'use client';

import { useState } from 'react';
import { Expense } from '@/types/expense';
import { ExportRecord, EmailExportConfig, ExportTemplateType } from '@/types/cloudExport';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EXPORT_TEMPLATES } from '@/utils/exportTemplates';
import { cloudExportService } from '@/services/cloudExportService';

interface EmailExportModalProps {
  expenses: Expense[];
  onClose: () => void;
  onExport: (record: ExportRecord) => void;
}

const EmailExportModal = ({ expenses, onClose, onExport }: EmailExportModalProps) => {
  const [recipients, setRecipients] = useState<string>('');
  const [subject, setSubject] = useState('Expense Report');
  const [message, setMessage] = useState('');
  const [template, setTemplate] = useState<ExportTemplateType>('monthly-summary');
  const [format, setFormat] = useState<'csv' | 'xlsx' | 'pdf'>('pdf');
  const [includeSummary, setIncludeSummary] = useState(true);
  const [scheduleEnabled, setScheduleEnabled] = useState(false);
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'monthly'>('monthly');
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    const recipientList = recipients
      .split(',')
      .map(r => r.trim())
      .filter(r => r.length > 0);

    if (recipientList.length === 0) {
      alert('Please add at least one recipient');
      return;
    }

    setSending(true);
    try {
      const config: EmailExportConfig = {
        recipients: recipientList,
        subject,
        message,
        template,
        format,
        includeSummary,
      };

      const record = await cloudExportService.sendEmailExport(expenses, config);
      onExport(record);
      onClose();
    } catch (error) {
      console.error('Failed to send email:', error);
      alert('Failed to send email. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span className="text-2xl">📧</span>
              Email Export
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Send expense reports directly to email
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          {/* Recipients */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Recipients (comma-separated)
            </label>
            <input
              type="text"
              value={recipients}
              onChange={e => setRecipients(e.target.value)}
              placeholder="john@example.com, jane@example.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">
              Separate multiple emails with commas
            </p>
          </div>

          {/* Subject */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={e => setSubject(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message (optional)
            </label>
            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              rows={3}
              placeholder="Add a personal message to your report..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Template Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Report Template
            </label>
            <select
              value={template}
              onChange={e => setTemplate(e.target.value as ExportTemplateType)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {EXPORT_TEMPLATES.map(t => (
                <option key={t.id} value={t.type}>
                  {t.icon} {t.name}
                </option>
              ))}
            </select>
          </div>

          {/* Format Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              File Format
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['csv', 'xlsx', 'pdf'] as const).map(fmt => (
                <button
                  key={fmt}
                  onClick={() => setFormat(fmt)}
                  className={`p-3 border-2 rounded-lg text-center transition-all ${
                    format === fmt
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="font-semibold uppercase">{fmt}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Options */}
          <div className="space-y-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={includeSummary}
                onChange={e => setIncludeSummary(e.target.checked)}
                className="rounded"
              />
              <span className="text-sm text-gray-700">
                Include summary statistics and charts
              </span>
            </label>
          </div>

          {/* Schedule Section */}
          <div className="border-t pt-4">
            <label className="flex items-center gap-2 mb-3">
              <input
                type="checkbox"
                checked={scheduleEnabled}
                onChange={e => setScheduleEnabled(e.target.checked)}
                className="rounded"
              />
              <span className="text-sm font-medium text-gray-700">
                📅 Schedule recurring emails
              </span>
            </label>

            {scheduleEnabled && (
              <div className="ml-6 space-y-3 p-4 bg-blue-50 rounded-lg">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Frequency
                  </label>
                  <select
                    value={frequency}
                    onChange={e => setFrequency(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="daily">📅 Daily</option>
                    <option value="weekly">📆 Weekly (Every Monday)</option>
                    <option value="monthly">📊 Monthly (1st of month)</option>
                  </select>
                </div>

                <div className="text-xs text-blue-700 bg-blue-100 p-2 rounded">
                  ℹ️ Scheduled reports will be sent automatically at 9:00 AM
                </div>
              </div>
            )}
          </div>

          {/* Preview Info */}
          <Card className="bg-gray-50">
            <div className="text-sm space-y-1">
              <div className="font-semibold text-gray-900 mb-2">
                📦 What will be sent:
              </div>
              <div className="text-gray-700">
                • {expenses.length} expense records
              </div>
              <div className="text-gray-700">
                • Format: {format.toUpperCase()} file
              </div>
              {includeSummary && (
                <div className="text-gray-700">
                  • Summary statistics and visualizations
                </div>
              )}
              {scheduleEnabled && (
                <div className="text-blue-700 font-medium">
                  • Will be sent {frequency}
                </div>
              )}
            </div>
          </Card>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={sending}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSend}
              disabled={sending}
              className="flex-1"
            >
              {sending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Sending...
                </>
              ) : (
                <>📧 Send Email</>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default EmailExportModal;
