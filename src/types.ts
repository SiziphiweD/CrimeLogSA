export type ScreenType =
  | 'splash'
  | 'onboarding'
  | 'auth'
  | 'home'
  | 'report_category'
  | 'report_details'
  | 'report_evidence'
  | 'case_summary'
  | 'cases'
  | 'scam_check'
  | 'get_help'
  | 'profile';

export type IncidentCategory =
  | 'Fraud'
  | 'Online Scam'
  | 'Banking Fraud'
  | 'Cybercrime'
  | 'Identity Theft'
  | 'Theft'
  | 'Other';

export interface SuspectInfo {
  phone?: string;
  email?: string;
  bankAccount?: string;
  websiteUrl?: string;
  additionalDetails?: string;
}

export interface EvidenceItem {
  id: string;
  name: string;
  size: string;
  type: 'image' | 'pdf' | 'document' | 'receipt';
  progress: number;
  url?: string;
  status: 'complete' | 'uploading' | 'error';
}

export interface TimelineEvent {
  title: string;
  time: string;
  status: 'completed' | 'current' | 'pending';
  description?: string;
}

export interface IncidentCase {
  id: string;
  caseNumber: string;
  title: string;
  category: IncidentCategory;
  description: string;
  date: string;
  location: string;
  amountLost?: number;
  suspectInfo?: SuspectInfo;
  evidence: EvidenceItem[];
  status: 'Active' | 'Pending' | 'Closed' | 'Under Review';
  timeline: TimelineEvent[];
  reportedAt: string;
}

export interface ScamCheckItem {
  id: string;
  queryType: 'phone' | 'email' | 'bank' | 'website';
  identifier: string;
  riskLevel: 'low' | 'caution' | 'high';
  reportCount: number;
  title: string;
  description: string;
  lastReported?: string;
  category?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  idNumber: string;
  isVerified: boolean;
  avatarUrl: string;
  notificationsEnabled: boolean;
  biometricsEnabled: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'alert' | 'update' | 'security';
}
