'use client';

import { useState, useEffect } from 'react';
import {
  CloudIntegration,
  ExportRecord,
  ShareLink,
  SyncStatus,
  CloudProvider,
} from '@/types/cloudExport';

const STORAGE_KEY = 'cloud-export-state';

interface UseCloudExportReturn {
  integrations: CloudIntegration[];
  exportHistory: ExportRecord[];
  shareLinks: ShareLink[];
  syncStatuses: SyncStatus[];
  addIntegration: (integration: CloudIntegration) => void;
  removeIntegration: (id: string) => void;
  addExportRecord: (record: ExportRecord) => void;
  addShareLink: (link: ShareLink) => void;
  removeShareLink: (id: string) => void;
  updateSyncStatus: (provider: CloudProvider, status: SyncStatus) => void;
  clearHistory: () => void;
}

export const useCloudExport = (): UseCloudExportReturn => {
  const [integrations, setIntegrations] = useState<CloudIntegration[]>([]);
  const [exportHistory, setExportHistory] = useState<ExportRecord[]>([]);
  const [shareLinks, setShareLinks] = useState<ShareLink[]>([]);
  const [syncStatuses, setSyncStatuses] = useState<SyncStatus[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setIntegrations(data.integrations || []);
        setExportHistory(data.exportHistory || []);
        setShareLinks(data.shareLinks || []);
        setSyncStatuses(data.syncStatuses || []);
      } catch (error) {
        console.error('Failed to load cloud export state:', error);
      }
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    const data = {
      integrations,
      exportHistory,
      shareLinks,
      syncStatuses,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [integrations, exportHistory, shareLinks, syncStatuses]);

  const addIntegration = (integration: CloudIntegration) => {
    setIntegrations(prev => [...prev, integration]);
  };

  const removeIntegration = (id: string) => {
    setIntegrations(prev => prev.filter(i => i.id !== id));
  };

  const addExportRecord = (record: ExportRecord) => {
    setExportHistory(prev => [record, ...prev].slice(0, 50)); // Keep last 50
  };

  const addShareLink = (link: ShareLink) => {
    setShareLinks(prev => [link, ...prev]);
  };

  const removeShareLink = (id: string) => {
    setShareLinks(prev => prev.filter(l => l.id !== id));
  };

  const updateSyncStatus = (provider: CloudProvider, status: SyncStatus) => {
    setSyncStatuses(prev => {
      const filtered = prev.filter(s => s.provider !== provider);
      return [...filtered, status];
    });
  };

  const clearHistory = () => {
    setExportHistory([]);
  };

  return {
    integrations,
    exportHistory,
    shareLinks,
    syncStatuses,
    addIntegration,
    removeIntegration,
    addExportRecord,
    addShareLink,
    removeShareLink,
    updateSyncStatus,
    clearHistory,
  };
};
