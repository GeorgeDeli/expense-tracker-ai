'use client';

import { useState } from 'react';
import { ShareLink, ExportRecord, SharePermission } from '@/types/cloudExport';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cloudExportService } from '@/services/cloudExportService';

interface ShareCenterProps {
  shareLinks: ShareLink[];
  onCreateLink: (link: ShareLink) => void;
  onRevokeLink: (id: string) => void;
  exportHistory: ExportRecord[];
}

const ShareCenter = ({
  shareLinks,
  onCreateLink,
  onRevokeLink,
  exportHistory,
}: ShareCenterProps) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedExport, setSelectedExport] = useState<string>('');
  const [expiresIn, setExpiresIn] = useState<number>(7);
  const [permission, setPermission] = useState<SharePermission>('view');
  const [allowDownload, setAllowDownload] = useState(true);
  const [creating, setCreating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCreateLink = async () => {
    setCreating(true);
    try {
      const expirationMs = expiresIn * 24 * 60 * 60 * 1000; // Convert days to ms
      const link = await cloudExportService.generateShareLink(
        selectedExport,
        expirationMs
      );

      // Update link with selected settings
      link.permission = permission;
      link.allowDownload = allowDownload;

      onCreateLink(link);
      setShowCreateModal(false);
      setSelectedExport('');
    } catch (error) {
      console.error('Failed to create share link:', error);
    } finally {
      setCreating(false);
    }
  };

  const handleCopyLink = (link: ShareLink) => {
    navigator.clipboard.writeText(link.url);
    setCopiedId(link.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleRevokeLink = async (linkId: string) => {
    try {
      await cloudExportService.revokeShareLink(linkId);
      onRevokeLink(linkId);
    } catch (error) {
      console.error('Failed to revoke link:', error);
    }
  };

  const getPermissionColor = (perm: SharePermission) => {
    switch (perm) {
      case 'view':
        return 'bg-blue-100 text-blue-700';
      case 'comment':
        return 'bg-yellow-100 text-yellow-700';
      case 'edit':
        return 'bg-red-100 text-red-700';
    }
  };

  const isExpired = (expiresAt?: string) => {
    if (!expiresAt) return false;
    return new Date(expiresAt) < new Date();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Share Center</h3>
          <p className="text-sm text-gray-600">
            Generate shareable links and QR codes for your exports
          </p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          ➕ Create Share Link
        </Button>
      </div>

      {/* Active Share Links */}
      {shareLinks.length === 0 ? (
        <Card className="text-center py-12">
          <div className="text-6xl mb-4">🔗</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No Share Links Yet
          </h3>
          <p className="text-gray-600 mb-4">
            Create shareable links to collaborate and share your expense reports
          </p>
          <Button onClick={() => setShowCreateModal(true)}>
            Create Your First Share Link
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {shareLinks.map(link => {
            const expired = isExpired(link.expiresAt);

            return (
              <Card
                key={link.id}
                className={`${expired ? 'opacity-60' : ''} border-l-4 border-l-purple-500`}
              >
                <div className="flex items-start gap-4">
                  {/* QR Code */}
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                      {link.qrCode ? (
                        <img
                          src={link.qrCode}
                          alt="QR Code"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-4xl">📱</div>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        const a = document.createElement('a');
                        a.href = link.qrCode || '';
                        a.download = `qr-${link.id}.png`;
                        a.click();
                      }}
                      className="w-full mt-2 text-xs text-blue-600 hover:text-blue-800"
                    >
                      Download QR
                    </button>
                  </div>

                  {/* Link Info */}
                  <div className="flex-grow min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`px-2 py-0.5 text-xs font-semibold rounded ${getPermissionColor(
                          link.permission
                        )}`}
                      >
                        {link.permission.toUpperCase()}
                      </span>
                      {expired && (
                        <span className="px-2 py-0.5 text-xs font-semibold rounded bg-red-100 text-red-700">
                          EXPIRED
                        </span>
                      )}
                      {link.allowDownload && (
                        <span className="px-2 py-0.5 text-xs font-semibold rounded bg-gray-100 text-gray-700">
                          📥 Downloads allowed
                        </span>
                      )}
                    </div>

                    <div className="bg-gray-100 rounded p-2 mb-2 font-mono text-sm break-all">
                      {link.url}
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
                      <span>🕒 Created: {new Date(link.createdAt).toLocaleDateString()}</span>
                      {link.expiresAt && (
                        <span>
                          ⏰ Expires: {new Date(link.expiresAt).toLocaleDateString()}
                        </span>
                      )}
                      <span>👁️ Views: {link.accessCount}</span>
                      {link.maxAccess && (
                        <span>📊 Limit: {link.maxAccess} views</span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCopyLink(link)}
                    >
                      {copiedId === link.id ? '✅ Copied!' : '📋 Copy Link'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRevokeLink(link.id)}
                    >
                      🗑️ Revoke
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Create Link Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-lg w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                Create Share Link
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              {/* Select Export */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Export to Share
                </label>
                <select
                  value={selectedExport}
                  onChange={e => setSelectedExport(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Choose an export...</option>
                  {exportHistory.slice(0, 10).map(record => (
                    <option key={record.id} value={record.id}>
                      {record.fileName} - {new Date(record.timestamp).toLocaleDateString()}
                    </option>
                  ))}
                </select>
              </div>

              {/* Permission Level */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Permission Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['view', 'comment', 'edit'] as SharePermission[]).map(perm => (
                    <button
                      key={perm}
                      onClick={() => setPermission(perm)}
                      className={`p-3 border-2 rounded-lg text-center transition-all ${
                        permission === perm
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <div className="font-semibold capitalize">{perm}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Expiration */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Link Expires In (days)
                </label>
                <input
                  type="number"
                  value={expiresIn}
                  onChange={e => setExpiresIn(Number(e.target.value))}
                  min="1"
                  max="365"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Options */}
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={allowDownload}
                    onChange={e => setAllowDownload(e.target.checked)}
                    className="rounded"
                  />
                  <span className="text-sm text-gray-700">
                    Allow recipients to download files
                  </span>
                </label>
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
                  onClick={handleCreateLink}
                  disabled={!selectedExport || creating}
                  className="flex-1"
                >
                  {creating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating...
                    </>
                  ) : (
                    '🔗 Create Link'
                  )}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ShareCenter;
