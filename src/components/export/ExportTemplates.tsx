'use client';

import { useState } from 'react';
import { Expense } from '@/types/expense';
import { ExportRecord, ExportTemplate } from '@/types/cloudExport';
import { EXPORT_TEMPLATES } from '@/utils/exportTemplates';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cloudExportService } from '@/services/cloudExportService';

interface ExportTemplatesProps {
  expenses: Expense[];
  onExport: (record: ExportRecord) => void;
}

const ExportTemplates = ({ expenses, onExport }: ExportTemplatesProps) => {
  const [selectedTemplate, setSelectedTemplate] = useState<ExportTemplate | null>(null);
  const [exporting, setExporting] = useState(false);
  const [showDestinationModal, setShowDestinationModal] = useState(false);

  const handleSelectTemplate = (template: ExportTemplate) => {
    setSelectedTemplate(template);
    setShowDestinationModal(true);
  };

  const handleExportLocal = async () => {
    if (!selectedTemplate) return;

    setExporting(true);
    try {
      // Simulate local export
      await new Promise(resolve => setTimeout(resolve, 1500));

      const record: ExportRecord = {
        id: `export-${Date.now()}`,
        timestamp: new Date().toISOString(),
        template: selectedTemplate.type,
        format: selectedTemplate.format,
        destination: 'local',
        status: 'success',
        fileName: `${selectedTemplate.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.${selectedTemplate.format}`,
        fileSize: Math.floor(Math.random() * 300000) + 10000,
        recordCount: expenses.length,
      };

      onExport(record);

      // Create and download file
      const blob = new Blob(['Export data here...'], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = record.fileName;
      link.click();
      URL.revokeObjectURL(url);

      setShowDestinationModal(false);
      setSelectedTemplate(null);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setExporting(false);
    }
  };

  const handleExportToCloud = async (destination: 'google-sheets' | 'dropbox' | 'onedrive') => {
    if (!selectedTemplate) return;

    setExporting(true);
    try {
      let record: ExportRecord;

      if (destination === 'google-sheets') {
        record = await cloudExportService.exportToGoogleSheets(expenses, selectedTemplate);
      } else {
        record = await cloudExportService.exportToCloudStorage(
          expenses,
          destination,
          selectedTemplate
        );
      }

      onExport(record);
      setShowDestinationModal(false);
      setSelectedTemplate(null);
    } catch (error) {
      console.error('Cloud export failed:', error);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Export Templates</h3>
          <p className="text-sm text-gray-600">
            Choose a template optimized for your export needs
          </p>
        </div>
        <div className="text-sm text-gray-600">
          {expenses.length} expenses ready to export
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {EXPORT_TEMPLATES.map(template => (
          <Card
            key={template.id}
            className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-500"
            onClick={() => handleSelectTemplate(template)}
          >
            <div className="flex flex-col h-full">
              <div className="flex items-start justify-between mb-3">
                <span className="text-4xl">{template.icon}</span>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded">
                  {template.format.toUpperCase()}
                </span>
              </div>

              <h4 className="font-semibold text-gray-900 mb-2">
                {template.name}
              </h4>

              <p className="text-sm text-gray-600 mb-4 flex-grow">
                {template.description}
              </p>

              <div className="space-y-2 pt-3 border-t">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  {template.includeSummary && (
                    <span className="flex items-center gap-1">
                      ✅ Summary
                    </span>
                  )}
                  {template.includeCharts && (
                    <span className="flex items-center gap-1">
                      📊 Charts
                    </span>
                  )}
                  {template.customizable && (
                    <span className="flex items-center gap-1">
                      ⚙️ Customizable
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Destination Modal */}
      {showDestinationModal && selectedTemplate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <span className="text-2xl">{selectedTemplate.icon}</span>
                  Export: {selectedTemplate.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Choose where to export your data
                </p>
              </div>
              <button
                onClick={() => {
                  setShowDestinationModal(false);
                  setSelectedTemplate(null);
                }}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-3">
              {/* Local Download */}
              <button
                onClick={handleExportLocal}
                disabled={exporting}
                className="w-full p-4 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">💾</span>
                  <div className="flex-grow">
                    <div className="font-semibold text-gray-900">Download Locally</div>
                    <div className="text-sm text-gray-600">
                      Save directly to your device
                    </div>
                  </div>
                  <span className="text-gray-400">→</span>
                </div>
              </button>

              {/* Google Sheets */}
              <button
                onClick={() => handleExportToCloud('google-sheets')}
                disabled={exporting}
                className="w-full p-4 border-2 border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">📊</span>
                  <div className="flex-grow">
                    <div className="font-semibold text-gray-900">Google Sheets</div>
                    <div className="text-sm text-gray-600">
                      Create a live spreadsheet
                    </div>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">
                    LIVE
                  </span>
                </div>
              </button>

              {/* Dropbox */}
              <button
                onClick={() => handleExportToCloud('dropbox')}
                disabled={exporting}
                className="w-full p-4 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">📦</span>
                  <div className="flex-grow">
                    <div className="font-semibold text-gray-900">Dropbox</div>
                    <div className="text-sm text-gray-600">
                      Save to your Dropbox folder
                    </div>
                  </div>
                  <span className="text-gray-400">→</span>
                </div>
              </button>

              {/* OneDrive */}
              <button
                onClick={() => handleExportToCloud('onedrive')}
                disabled={exporting}
                className="w-full p-4 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">☁️</span>
                  <div className="flex-grow">
                    <div className="font-semibold text-gray-900">OneDrive</div>
                    <div className="text-sm text-gray-600">
                      Sync with Microsoft OneDrive
                    </div>
                  </div>
                  <span className="text-gray-400">→</span>
                </div>
              </button>
            </div>

            {exporting && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                  <span className="text-sm text-blue-900 font-medium">
                    Exporting your data...
                  </span>
                </div>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};

export default ExportTemplates;
