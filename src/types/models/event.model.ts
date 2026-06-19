export interface EventDocument {
  id: string;
  title: string;
  description: string;
  coverImageKey: string;  // Cloudflare R2 Key
  eventDate: number;       // Epoch timestamp
  areaHash: string;
  exactLocation?: {
    lat: number;
    lng: number;
    address: string;
  };
  accessType: 'public' | 'community_members' | 'approval_required' | 'invite_only';
  parentCommunityId: string | null; // Null if independent event
  organizerId: string;
  attendeeCount: number;
  createdAt: number;
}
