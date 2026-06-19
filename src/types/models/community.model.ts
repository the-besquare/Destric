export interface CommunityDocument {
  id: string;
  name: string;
  description: string;
  bannerImageKey: string; // Cloudflare R2 Key
  visibility: 'public' | 'private' | 'hidden';
  joinPolicy: 'open' | 'approval_required' | 'invite_only';
  creatorId: string;
  areaHash: string;       // 8-character geohash for proximity
  city: string;
  memberCount: number;
  createdAt: number;
}
