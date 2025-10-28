'use client';

import { ExportRecord } from '@/types/cloudExport';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

interface ExportHistoryProps {
  history: ExportRecord[];
  onClear: () => void;
}

const ExportHistory = ({ history, onClear }: ExportHistoryProps) => {
  const getStatusColor = (status: ExportRecord['status']) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-700';
      case 'failed':
        return 'bg-red-100 text-red-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'processing':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getDestinationIcon = (destination: ExportRecord['destination']) => {
    switch (destination) {
      case 'google-sheets':
        return '📊';
      case 'dropbox':
        return '📦';
      case 'onedrive':
        return '☁️';
      case 'google-drive':
        return '📁';
      case 'email':
        return '📧';
      case 'local':
        return '💾';
      default:
        return '📄';
    }
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return 'N/A';
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(1)} KB`;
    return `${(kb / 1024).toFixed(1)} MB`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  if (history.length === 0) {
    return (
      <Card className="text-center py-12">
        <div className="text-6xl mb-4">📜</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          No Export History
        </h3>
        <p className="text-gray-600">
          Your export history will appear here once you start exporting data
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Export History</h3>
          <p className="text-sm text-gray-600">
            Track all your exports and access previous files
          </p>
        </div>
        <Button variant="outline" onClick={onClear} size="sm">
          🗑️ Clear History
        </Button>
      </div>

      {/* History List */}
      <div className="space-y-3">
        {history.map(record => (
          <Card
            key={record.id}
            className="hover:shadow-md transition-shadow border-l-4 border-l-blue-500"
          >
            <div className="flex items-center gap-4">
              {/* Icon */}
              <div className="text-4xl">
                {getDestinationIcon(record.destination)}
              </div>

              {/* Main Info */}
              <div className="flex-grow min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-gray-900 truncate">
                    {record.fileName}
                  </h4>
                  <span
                    className={`px-2 py-0.5 text-xs font-semibold rounded ${getStatusColor(
                      record.status
                    )}`}
                  >
                    {record.status}
                  </span>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
                  <span>📅 {formatDate(record.timestamp)}</span>
                  <span>📊 {record.recordCount} records</span>
                  <span>📦 {formatFileSize(record.fileSize)}</span>
                  <span>
                    📋 {record.template.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </span>
                </div>

                {record.error && (
                  <div className="mt-2 text-xs text-red-600 bg-red-50 p-2 rounded">
                    ⚠️ {record.error}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2">
                {record.downloadUrl && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(record.downloadUrl, '_blank')}
                  >
                    📥 Download
                  </Button>
                )}
                {record.shareableLink && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(record.shareableLink, '_blank')}
                  >
                    🔗 Open
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Summary Stats */}
      <Card className="bg-gray-50">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-gray-900">
              {history.length}
            </div>
            <div className="text-sm text-gray-600">Total Exports</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">
              {history.filter(r => r.status === 'success').length}
            </div>
            <div className="text-sm text-gray-600">Successful</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-red-600">
              {history.filter(r => r.status === 'failed').length}
            </div>
            <div className="text-sm text-gray-600">Failed</div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ExportHistory;
