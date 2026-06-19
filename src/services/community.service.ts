import { communityRepository } from '../repositories/community.repository';
import { CommunityDocument } from '../types/models/community.model';

export class CommunityService {
  async getLocalCommunities(areaHash: string, currentUserId?: string): Promise<CommunityDocument[]> {
    const communities = await communityRepository.getByAreaHash(areaHash);
    
    // Visibility logic: Filter out 'hidden' communities unless the user is a member
    // For now, we strip metadata if it's private/hidden and user is not verified as a member
    // Assuming currentUserId is not in members (membership logic to be implemented)
    
    return communities.map(c => {
      if (c.visibility === 'hidden') {
        // Only return if user is a member (mock check for now)
        // return currentUserId && isMember(c.id, currentUserId) ? c : null;
      }
      if (c.visibility === 'private') {
        // Strip sensitive info if not a member
        return {
          ...c,
          description: 'This community is private.',
        };
      }
      return c;
    }).filter(Boolean) as CommunityDocument[];
  }
}

export const communityService = new CommunityService();
