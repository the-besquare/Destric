export type ReportTargetType = 'user' | 'post' | 'community' | 'business' | 'event' | 'listing' | 'message' | 'review';

export interface ReportDocument {
  id: string;
  targetType: ReportTargetType;
  targetId: string;
  reporterId: string;
  reason: string;
  status: 'pending' | 'investigating' | 'resolved' | 'dismissed' | 'appealed';
  timestamp: number;
  resolutionNotes?: string;
  resolvedByAdminId?: string;
}
