'use client';

import { useState } from 'react';
import { CloudIntegration, ScheduleFrequency, ExportTemplateType } from '@/types/cloudExport';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EXPORT_TEMPLATES } from '@/utils/exportTemplates';

interface ScheduleManagerProps {
  integrations: CloudIntegration[];
}

interface Schedule {
  id: string;
  enabled: boolean;
  name: string;
  frequency: ScheduleFrequency;
  template: ExportTemplateType;
  destination: string;
  time: string;
  nextRun: string;
}

const ScheduleManager = ({ integrations }: ScheduleManagerProps) => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newSchedule, setNewSchedule] = useState({
    name: '',
    frequency: 'monthly' as ScheduleFrequency,
    template: 'monthly-summary' as ExportTemplateType,
    destination: '',
    time: '09:00',
  });

  const handleCreateSchedule = () => {
    const schedule: Schedule = {
      id: `schedule-${Date.now()}`,
      enabled: true,
      name: newSchedule.name || `${newSchedule.frequency} Export`,
      frequency: newSchedule.frequency,
      template: newSchedule.template,
      destination: newSchedule.destination,
      time: newSchedule.time,
      nextRun: calculateNextRun(newSchedule.frequency, newSchedule.time),
    };

    setSchedules([...schedules, schedule]);
    setShowCreateModal(false);
    setNewSchedule({
      name: '',
      frequency: 'monthly',
      template: 'monthly-summary',
      destination: '',
      time: '09:00',
    });
  };

  const calculateNextRun = (frequency: ScheduleFrequency, time: string): string => {
    const now = new Date();
    const [hours, minutes] = time.split(':').map(Number);

    switch (frequency) {
      case 'daily': {
        const next = new Date(now);
        next.setHours(hours, minutes, 0, 0);
        if (next <= now) next.setDate(next.getDate() + 1);
        return next.toISOString();
      }
      case 'weekly': {
        const next = new Date(now);
        next.setHours(hours, minutes, 0, 0);
        const daysUntilMonday = (8 - next.getDay()) % 7 || 7;
        next.setDate(next.getDate() + daysUntilMonday);
        return next.toISOString();
      }
      case 'monthly': {
        const next = new Date(now.getFullYear(), now.getMonth() + 1, 1, hours, minutes);
        return next.toISOString();
      }
      case 'quarterly': {
        const month = now.getMonth();
        const nextQuarterMonth = Math.ceil((month + 1) / 3) * 3;
        const next = new Date(now.getFullYear(), nextQuarterMonth, 1, hours, minutes);
        return next.toISOString();
      }
      case 'yearly': {
        const next = new Date(now.getFullYear() + 1, 0, 1, hours, minutes);
        return next.toISOString();
      }
    }
  };

  const toggleSchedule = (id: string) => {
    setSchedules(schedules.map(s =>
      s.id === id ? { ...s, enabled: !s.enabled } : s
    ));
  };

  const deleteSchedule = (id: string) => {
    setSchedules(schedules.filter(s => s.id !== id));
  };

  const getFrequencyIcon = (frequency: ScheduleFrequency) => {
    switch (frequency) {
      case 'daily': return '📅';
      case 'weekly': return '📆';
      case 'monthly': return '📊';
      case 'quarterly': return '📈';
      case 'yearly': return '🎆';
    }
  };

  if (schedules.length === 0 && !showCreateModal) {
    return (
      <div className="space-y-6">
        <Card className="text-center py-12">
          <div className="text-6xl mb-4">⏰</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No Scheduled Exports
          </h3>
          <p className="text-gray-600 mb-6">
            Automate your reporting with scheduled exports to email or cloud storage
          </p>
          <Button onClick={() => setShowCreateModal(true)}>
            ➕ Create Schedule
          </Button>
        </Card>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="text-center">
            <div className="text-3xl mb-2">🤖</div>
            <h4 className="font-semibold text-gray-900 mb-1">Automated</h4>
            <p className="text-sm text-gray-600">
              Set it and forget it - exports run automatically
            </p>
          </Card>
          <Card className="text-center">
            <div className="text-3xl mb-2">📧</div>
            <h4 className="font-semibold text-gray-900 mb-1">Email Delivery</h4>
            <p className="text-sm text-gray-600">
              Reports delivered straight to your inbox
            </p>
          </Card>
          <Card className="text-center">
            <div className="text-3xl mb-2">☁️</div>
            <h4 className="font-semibold text-gray-900 mb-1">Cloud Backup</h4>
            <p className="text-sm text-gray-600">
              Automatic backups to your cloud storage
            </p>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Schedule Manager</h3>
          <p className="text-sm text-gray-600">
            Automate recurring exports and backups
          </p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          ➕ New Schedule
        </Button>
      </div>

      {/* Schedules List */}
      {schedules.length > 0 && (
        <div className="space-y-3">
          {schedules.map(schedule => (
            <Card
              key={schedule.id}
              className={`border-l-4 ${
                schedule.enabled ? 'border-l-green-500' : 'border-l-gray-400'
              } ${!schedule.enabled ? 'opacity-60' : ''}`}
            >
              <div className="flex items-center gap-4">
                {/* Toggle */}
                <button
                  onClick={() => toggleSchedule(schedule.id)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-colors ${
                    schedule.enabled
                      ? 'bg-green-100 hover:bg-green-200'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {schedule.enabled ? '✅' : '⏸️'}
                </button>

                {/* Info */}
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-gray-900">{schedule.name}</h4>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded">
                      {getFrequencyIcon(schedule.frequency)} {schedule.frequency.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
                    <span>📋 {EXPORT_TEMPLATES.find(t => t.type === schedule.template)?.name}</span>
                    <span>📍 {schedule.destination}</span>
                    <span>🕐 {schedule.time}</span>
                    <span>⏭️ Next: {new Date(schedule.nextRun).toLocaleString()}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => deleteSchedule(schedule.id)}
                  >
                    🗑️
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-lg w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                Create Schedule
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Schedule Name
                </label>
                <input
                  type="text"
                  value={newSchedule.name}
                  onChange={e => setNewSchedule({ ...newSchedule, name: e.target.value })}
                  placeholder="e.g., Monthly Report"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Frequency */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Frequency
                </label>
                <select
                  value={newSchedule.frequency}
                  onChange={e => setNewSchedule({ ...newSchedule, frequency: e.target.value as ScheduleFrequency })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="daily">📅 Daily</option>
                  <option value="weekly">📆 Weekly</option>
                  <option value="monthly">📊 Monthly</option>
                  <option value="quarterly">📈 Quarterly</option>
                  <option value="yearly">🎆 Yearly</option>
                </select>
              </div>

              {/* Template */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Export Template
                </label>
                <select
                  value={newSchedule.template}
                  onChange={e => setNewSchedule({ ...newSchedule, template: e.target.value as ExportTemplateType })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {EXPORT_TEMPLATES.map(t => (
                    <option key={t.id} value={t.type}>
                      {t.icon} {t.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Destination */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Destination
                </label>
                <select
                  value={newSchedule.destination}
                  onChange={e => setNewSchedule({ ...newSchedule, destination: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select destination...</option>
                  <option value="email">📧 Email</option>
                  {integrations.filter(i => i.status === 'connected').map(i => (
                    <option key={i.id} value={i.provider}>
                      {i.provider === 'google-sheets' && '📊'} {i.provider}
                    </option>
                  ))}
                </select>
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time
                </label>
                <input
                  type="time"
                  value={newSchedule.time}
                  onChange={e => setNewSchedule({ ...newSchedule, time: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateSchedule}
                  disabled={!newSchedule.destination}
                  className="flex-1"
                >
                  ✅ Create
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ScheduleManager;
