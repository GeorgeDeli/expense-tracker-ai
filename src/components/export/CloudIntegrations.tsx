'use client';

import { useState } from 'react';
import { CloudIntegration, CloudProvider, SyncStatus } from '@/types/cloudExport';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cloudExportService } from '@/services/cloudExportService';
import { useExpenses } from '@/hooks/useExpenses';

interface CloudIntegrationsProps {
  integrations: CloudIntegration[];
  onConnect: (integration: CloudIntegration) => void;
  onDisconnect: (id: string) => void;
  onSync: (provider: CloudProvider, status: SyncStatus) => void;
}

const AVAILABLE_PROVIDERS = [
  {
    id: 'google-sheets' as CloudProvider,
    name: 'Google Sheets',
    icon: '📊',
    description: 'Sync expenses to live spreadsheets',
    color: 'green',
    features: ['Real-time sync', 'Automatic formulas', 'Collaboration'],
  },
  {
    id: 'dropbox' as CloudProvider,
    name: 'Dropbox',
    icon: '📦',
    description: 'Backup files to Dropbox',
    color: 'blue',
    features: ['Auto backup', 'File versioning', 'Easy sharing'],
  },
  {
    id: 'onedrive' as CloudProvider,
    name: 'OneDrive',
    icon: '☁️',
    description: 'Sync with Microsoft OneDrive',
    color: 'blue',
    features: ['Microsoft integration', 'Office compatibility', 'Cloud storage'],
  },
  {
    id: 'google-drive' as CloudProvider,
    name: 'Google Drive',
    icon: '📁',
    description: 'Store in Google Drive',
    color: 'yellow',
    features: ['15GB free storage', 'Easy access', 'Google ecosystem'],
  },
];

const CloudIntegrations = ({
  integrations,
  onConnect,
  onDisconnect,
  onSync,
}: CloudIntegrationsProps) => {
  const [connecting, setConnecting] = useState<CloudProvider | null>(null);
  const [syncing, setSyncing] = useState<CloudProvider | null>(null);
  const { expenses } = useExpenses();

  const handleConnect = async (provider: CloudProvider) => {
    setConnecting(provider);
    try {
      const integration = await cloudExportService.connectProvider(provider);
      onConnect(integration);
    } catch (error) {
      console.error('Connection failed:', error);
    } finally {
      setConnecting(null);
    }
  };

  const handleDisconnect = async (integration: CloudIntegration) => {
    try {
      await cloudExportService.disconnectProvider(integration.id);
      onDisconnect(integration.id);
    } catch (error) {
      console.error('Disconnection failed:', error);
    }
  };

  const handleSync = async (integration: CloudIntegration) => {
    setSyncing(integration.provider);
    try {
      // Update status to syncing
      onSync(integration.provider, {
        provider: integration.provider,
        status: 'syncing',
        progress: 0,
        message: 'Starting sync...',
        pendingChanges: 0,
      });

      const status = await cloudExportService.syncWithProvider(
        integration.provider,
        expenses
      );

      onSync(integration.provider, status);
    } catch (error) {
      onSync(integration.provider, {
        provider: integration.provider,
        status: 'error',
        message: 'Sync failed',
        pendingChanges: 0,
      });
    } finally {
      setSyncing(null);
    }
  };

  const getIntegration = (provider: CloudProvider) => {
    return integrations.find(i => i.provider === provider);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Cloud Integrations</h3>
          <p className="text-sm text-gray-600">
            Connect your favorite cloud services for seamless data sync
          </p>
        </div>
        <div className="text-sm text-gray-600">
          {integrations.filter(i => i.status === 'connected').length} connected
        </div>
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {AVAILABLE_PROVIDERS.map(provider => {
          const integration = getIntegration(provider.id);
          const isConnected = !!integration;
          const isSyncing = syncing === provider.id;
          const isConnecting = connecting === provider.id;

          return (
            <Card
              key={provider.id}
              className={`border-2 transition-all ${
                isConnected
                  ? 'border-green-300 bg-green-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="flex items-start gap-4">
                <span className="text-5xl">{provider.icon}</span>

                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">
                      {provider.name}
                    </h4>
                    {isConnected && (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        Connected
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-600 mb-3">
                    {provider.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {provider.features.map(feature => (
                      <span
                        key={feature}
                        className="px-2 py-1 bg-white text-gray-700 text-xs rounded border"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Connection Info */}
                  {isConnected && integration && (
                    <div className="mb-3 p-2 bg-white rounded text-xs space-y-1">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Account:</span>
                        <span className="font-medium">{integration.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last sync:</span>
                        <span className="font-medium">
                          {integration.lastSyncedAt
                            ? new Date(integration.lastSyncedAt).toLocaleString()
                            : 'Never'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Auto-sync:</span>
                        <span className="font-medium">
                          {integration.autoSync ? `✅ ${integration.syncFrequency}` : '❌ Off'}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2">
                    {!isConnected ? (
                      <Button
                        onClick={() => handleConnect(provider.id)}
                        disabled={isConnecting}
                        className="flex-grow"
                        size="sm"
                      >
                        {isConnecting ? (
                          <>
                            <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-2"></div>
                            Connecting...
                          </>
                        ) : (
                          <>🔗 Connect</>
                        )}
                      </Button>
                    ) : (
                      <>
                        <Button
                          onClick={() => handleSync(integration!)}
                          disabled={isSyncing}
                          variant="outline"
                          size="sm"
                          className="flex-grow"
                        >
                          {isSyncing ? (
                            <>
                              <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-600 mr-2"></div>
                              Syncing...
                            </>
                          ) : (
                            <>🔄 Sync Now</>
                          )}
                        </Button>
                        <Button
                          onClick={() => handleDisconnect(integration!)}
                          variant="outline"
                          size="sm"
                        >
                          ❌
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Integration Tips */}
      {integrations.length === 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <div className="flex items-start gap-4">
            <span className="text-3xl">💡</span>
            <div>
              <h4 className="font-semibold text-blue-900 mb-2">
                Why Connect Cloud Services?
              </h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Automatic backups keep your data safe</li>
                <li>• Real-time sync across all your devices</li>
                <li>• Easy collaboration and sharing with others</li>
                <li>• Access your expenses from anywhere</li>
              </ul>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default CloudIntegrations;
