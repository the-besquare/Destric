export type Visibility = 'public' | 'private' | 'hidden';
export type JoinPolicy = 'open' | 'approval_required' | 'invite_only';
export type EventAccess = 'public' | 'community_members' | 'approval_required' | 'invite_only';
export type ReportStatus = 'pending' | 'investigating' | 'resolved' | 'dismissed' | 'appealed';
export type ReportTarget = 'user' | 'post' | 'community' | 'business' | 'event' | 'listing' | 'message' | 'review';
export type ConversationContext = 'marketplace' | 'community' | 'business' | 'event' | 'direct';

export interface BaseEntity {
  id: string;
  createdAt: number;
  updatedAt: number;
}

export interface GeoPoint {
  latitude: number;
  longitude: number;
}

export interface User extends BaseEntity {
  email: string;
  displayName: string;
  areaId: string;
  avatarUrl?: string;
  bio?: string;
}
