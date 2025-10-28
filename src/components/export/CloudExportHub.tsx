'use client';

import { useState } from 'react';
import { useExpenses } from '@/hooks/useExpenses';
import { useCloudExport } from '@/hooks/useCloudExport';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import ExportTemplates from './ExportTemplates';
import CloudIntegrations from './CloudIntegrations';
import ExportHistory from './ExportHistory';
import ShareCenter from './ShareCenter';
import ScheduleManager from './ScheduleManager';
import SyncStatusBar from './SyncStatusBar';
import EmailExportModal from './EmailExportModal';

type TabType = 'templates' | 'integrations' | 'history' | 'share' | 'schedule';

const CloudExportHub = () => {
  const [activeTab, setActiveTab] = useState<TabType>('templates');
  const [showEmailModal, setShowEmailModal] = useState(false);
  const { expenses } = useExpenses();
  const cloudExport = useCloudExport();

  const tabs = [
    { id: 'templates' as TabType, label: 'Export Templates', icon: '📋', count: 6 },
    { id: 'integrations' as TabType, label: 'Integrations', icon: '🔗', count: cloudExport.integrations.length },
    { id: 'history' as TabType, label: 'History', icon: '📜', count: cloudExport.exportHistory.length },
    { id: 'share' as TabType, label: 'Share', icon: '🔗', count: cloudExport.shareLinks.length },
    { id: 'schedule' as TabType, label: 'Schedule', icon: '⏰', count: 0 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <span className="text-3xl">☁️</span>
            Cloud Export Hub
          </h2>
          <p className="text-gray-600 mt-1">
            Export, share, and sync your expenses across platforms
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setShowEmailModal(true)}
          >
            📧 Email Export
          </Button>
          <Button onClick={() => setActiveTab('templates')}>
            ✨ Quick Export
          </Button>
        </div>
      </div>

      {/* Sync Status Bar */}
      <SyncStatusBar
        syncStatuses={cloudExport.syncStatuses}
        integrations={cloudExport.integrations}
      />

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-4 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-2 px-4 py-3 border-b-2 font-medium text-sm whitespace-nowrap
                transition-colors duration-200
                ${activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                }
              `}
            >
              <span className="text-lg">{tab.icon}</span>
              {tab.label}
              {tab.count > 0 && (
                <span className={`
                  px-2 py-0.5 rounded-full text-xs font-semibold
                  ${activeTab === tab.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-600'
                  }
                `}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === 'templates' && (
          <ExportTemplates
            expenses={expenses}
            onExport={cloudExport.addExportRecord}
          />
        )}

        {activeTab === 'integrations' && (
          <CloudIntegrations
            integrations={cloudExport.integrations}
            onConnect={cloudExport.addIntegration}
            onDisconnect={cloudExport.removeIntegration}
            onSync={cloudExport.updateSyncStatus}
          />
        )}

        {activeTab === 'history' && (
          <ExportHistory
            history={cloudExport.exportHistory}
            onClear={cloudExport.clearHistory}
          />
        )}

        {activeTab === 'share' && (
          <ShareCenter
            shareLinks={cloudExport.shareLinks}
            onCreateLink={cloudExport.addShareLink}
            onRevokeLink={cloudExport.removeShareLink}
            exportHistory={cloudExport.exportHistory}
          />
        )}

        {activeTab === 'schedule' && (
          <ScheduleManager
            integrations={cloudExport.integrations}
          />
        )}
      </div>

      {/* Email Export Modal */}
      {showEmailModal && (
        <EmailExportModal
          expenses={expenses}
          onClose={() => setShowEmailModal(false)}
          onExport={cloudExport.addExportRecord}
        />
      )}

      {/* Quick Stats */}
      <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-900">
              {cloudExport.exportHistory.length}
            </div>
            <div className="text-sm text-blue-700">Total Exports</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-900">
              {cloudExport.integrations.filter(i => i.status === 'connected').length}
            </div>
            <div className="text-sm text-blue-700">Connected Services</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-900">
              {cloudExport.shareLinks.length}
            </div>
            <div className="text-sm text-blue-700">Active Shares</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-900">
              {expenses.length}
            </div>
            <div className="text-sm text-blue-700">Records Available</div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CloudExportHub;
