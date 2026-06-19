import { inboxRepository } from '../repositories/inbox.repository';

export class InboxService {
  async findOrCreateContextConversation(
    contextId: string, 
    contextType: 'marketplace' | 'community' | 'business' | 'event' | 'direct',
    currentUserId: string,
    targetUserId: string,
    contextSnapshot: { title: string; imageUrl?: string; price?: number }
  ): Promise<string> {
    const existing = await inboxRepository.findConversationByContext(contextId, currentUserId);
    
    if (existing) {
      return existing.id;
    }

    // Create a new conversation specifically for this context
    const conversationId = await inboxRepository.createConversation({
      contextId,
      contextType,
      participantIds: [currentUserId, targetUserId],
      contextSnapshot,
      lastMessage: 'Conversation started',
      lastMessageAt: Date.now(),
      unreadCount: {
        [targetUserId]: 1, // Start with 1 unread for the target
        [currentUserId]: 0
      }
    });

    return conversationId;
  }

  async sendMessage(conversationId: string, senderId: string, text: string) {
    await inboxRepository.sendMessage(conversationId, senderId, text);
  }
}

export const inboxService = new InboxService();
