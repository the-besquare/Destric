import { eventRepository } from '../repositories/event.repository';
import { EventDocument } from '../types/models/event.model';

export class EventService {
  async getLocalEvents(areaHash: string, currentUserId?: string): Promise<EventDocument[]> {
    const events = await eventRepository.getByAreaHash(areaHash);
    
    // Access control logic
    return events.filter(e => {
      if (e.accessType === 'community_members') {
        // Require currentUserId to be a member of e.parentCommunityId
        // return currentUserId && isMember(e.parentCommunityId, currentUserId);
        // Returning true for development
        return true; 
      }
      if (e.accessType === 'invite_only') {
        // Check invites
        return true;
      }
      return true;
    });
  }
}

export const eventService = new EventService();
