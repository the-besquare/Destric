export interface ConversationDocument {
  id: string;
  contextType: 'marketplace' | 'community' | 'business' | 'event' | 'direct';
  contextId: string;       // e.g., the marketplace listing ID
  contextSnapshot: {       // Denormalized data so the inbox UI loads instantly
    title: string;
    imageUrl?: string;
    price?: number;
  };
  participantIds: string[];
  lastMessage: string;
  lastMessageAt: number;
  unreadCount: Record<string, number>; // Maps userId -> unread count
}

export interface MessageDocument {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  attachmentKey?: string;  // Cloudflare R2 Key
  timestamp: number;
}
