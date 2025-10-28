import { Expense } from './expense';

// Export template types
export type ExportTemplateType =
  | 'tax-report'
  | 'monthly-summary'
  | 'category-analysis'
  | 'budget-report'
  | 'year-end-summary'
  | 'expense-detail'
  | 'custom';

export interface ExportTemplate {
  id: string;
  name: string;
  type: ExportTemplateType;
  description: string;
  icon: string;
  fields: string[];
  format: 'csv' | 'xlsx' | 'pdf' | 'json';
  includeSummary: boolean;
  includeCharts: boolean;
  customizable: boolean;
}

// Cloud integration types
export type CloudProvider =
  | 'google-sheets'
  | 'dropbox'
  | 'onedrive'
  | 'google-drive'
  | 'email';

export type IntegrationStatus =
  | 'connected'
  | 'disconnected'
  | 'syncing'
  | 'error'
  | 'pending';

export interface CloudIntegration {
  id: string;
  provider: CloudProvider;
  status: IntegrationStatus;
  connectedAt?: string;
  lastSyncedAt?: string;
  email?: string;
  autoSync: boolean;
  syncFrequency?: 'realtime' | 'hourly' | 'daily' | 'weekly' | 'manual';
}

// Export history types
export interface ExportRecord {
  id: string;
  timestamp: string;
  template: ExportTemplateType;
  format: string;
  destination: CloudProvider | 'local';
  status: 'success' | 'failed' | 'pending' | 'processing';
  fileName: string;
  fileSize?: number;
  recordCount: number;
  downloadUrl?: string;
  shareableLink?: string;
  expiresAt?: string;
  error?: string;
}

// Sharing types
export type SharePermission = 'view' | 'comment' | 'edit';

export interface ShareLink {
  id: string;
  url: string;
  qrCode?: string;
  createdAt: string;
  expiresAt?: string;
  accessCount: number;
  maxAccess?: number;
  password?: string;
  permission: SharePermission;
  allowDownload: boolean;
  template: ExportTemplateType;
}

// Scheduling types
export type ScheduleFrequency = 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';

export interface ExportSchedule {
  id: string;
  enabled: boolean;
  frequency: ScheduleFrequency;
  dayOfWeek?: number; // 0-6 for weekly
  dayOfMonth?: number; // 1-31 for monthly
  time: string; // HH:MM format
  template: ExportTemplateType;
  destination: CloudProvider;
  recipients?: string[];
  lastRun?: string;
  nextRun: string;
}

// Email export types
export interface EmailExportConfig {
  recipients: string[];
  subject: string;
  message?: string;
  template: ExportTemplateType;
  format: 'csv' | 'xlsx' | 'pdf';
  schedule?: ExportSchedule;
  includeSummary: boolean;
}

// Backup configuration
export interface BackupConfig {
  enabled: boolean;
  provider: CloudProvider;
  frequency: ScheduleFrequency;
  retentionDays: number;
  includeAttachments: boolean;
  encrypted: boolean;
  lastBackup?: string;
  nextBackup?: string;
}

// Sync status
export interface SyncStatus {
  provider: CloudProvider;
  status: 'idle' | 'syncing' | 'success' | 'error';
  progress?: number;
  message?: string;
  lastSync?: string;
  pendingChanges: number;
}

// Cloud export hub state
export interface CloudExportState {
  integrations: CloudIntegration[];
  exportHistory: ExportRecord[];
  shareLinks: ShareLink[];
  schedules: ExportSchedule[];
  syncStatus: SyncStatus[];
  backupConfig: BackupConfig | null;
}
