'use client';

import { SyncStatus, CloudIntegration } from '@/types/cloudExport';

interface SyncStatusBarProps {
  syncStatuses: SyncStatus[];
  integrations: CloudIntegration[];
}

const SyncStatusBar = ({ syncStatuses, integrations }: SyncStatusBarProps) => {
  const connectedIntegrations = integrations.filter(i => i.status === 'connected');

  if (connectedIntegrations.length === 0) {
    return null;
  }

  const activeSyncs = syncStatuses.filter(s => s.status === 'syncing');
  const recentErrors = syncStatuses.filter(s => s.status === 'error');

  if (activeSyncs.length === 0 && recentErrors.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-sm text-green-800 font-medium">
            All services connected and synced
          </span>
          <div className="flex-grow"></div>
          <div className="flex gap-2">
            {connectedIntegrations.map(integration => {
              const status = syncStatuses.find(s => s.provider === integration.provider);
              return (
                <div
                  key={integration.id}
                  className="flex items-center gap-1 px-2 py-1 bg-white rounded text-xs"
                >
                  <span>
                    {integration.provider === 'google-sheets' && '📊'}
                    {integration.provider === 'dropbox' && '📦'}
                    {integration.provider === 'onedrive' && '☁️'}
                    {integration.provider === 'google-drive' && '📁'}
                  </span>
                  <span className="text-gray-700">{integration.provider}</span>
                  {status?.lastSync && (
                    <span className="text-gray-500">
                      • {new Date(status.lastSync).toLocaleTimeString()}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (activeSyncs.length > 0) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
        <div className="space-y-2">
          {activeSyncs.map(sync => (
            <div key={sync.provider} className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
              <div className="flex-grow">
                <div className="text-sm text-blue-900 font-medium">
                  Syncing with {sync.provider}...
                </div>
                {sync.message && (
                  <div className="text-xs text-blue-700">{sync.message}</div>
                )}
              </div>
              {sync.progress !== undefined && (
                <div className="w-32">
                  <div className="h-2 bg-blue-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 transition-all duration-300"
                      style={{ width: `${sync.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (recentErrors.length > 0) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
        <div className="space-y-2">
          {recentErrors.map(error => (
            <div key={error.provider} className="flex items-center gap-3">
              <span className="text-xl">⚠️</span>
              <div className="flex-grow">
                <div className="text-sm text-red-900 font-medium">
                  Sync error with {error.provider}
                </div>
                {error.message && (
                  <div className="text-xs text-red-700">{error.message}</div>
                )}
              </div>
              <button className="px-3 py-1 text-xs bg-red-100 hover:bg-red-200 text-red-800 rounded font-medium">
                Retry
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
};

export default SyncStatusBar;
