import { collection, query, where, orderBy, doc, getDoc, setDoc, updateDoc, addDoc, serverTimestamp, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase/config';
import { ConversationDocument, MessageDocument } from '../types/models/inbox.model';

export class InboxRepository {
  private conversationsCol = 'conversations';
  private messagesCol = 'messages';

  // Returns the query object for onSnapshot listeners
  getConversationsQuery(userId: string) {
    return query(
      collection(db, this.conversationsCol),
      where('participantIds', 'array-contains', userId),
      orderBy('lastMessageAt', 'desc')
    );
  }

  getMessagesQuery(conversationId: string) {
    return query(
      collection(db, this.messagesCol),
      where('conversationId', '==', conversationId),
      orderBy('timestamp', 'asc')
    );
  }

  async findConversationByContext(contextId: string, currentUserId: string): Promise<ConversationDocument | null> {
    // Queries for a conversation specifically tied to a context where the current user is a participant
    const q = query(
      collection(db, this.conversationsCol),
      where('contextId', '==', contextId),
      where('participantIds', 'array-contains', currentUserId),
      limit(1)
    );
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as ConversationDocument;
  }

  async createConversation(data: Omit<ConversationDocument, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, this.conversationsCol), data);
    return docRef.id;
  }

  async sendMessage(conversationId: string, senderId: string, text: string, attachmentKey?: string): Promise<void> {
    const msgData: Omit<MessageDocument, 'id'> = {
      conversationId,
      senderId,
      text,
      timestamp: Date.now(),
      ...(attachmentKey && { attachmentKey })
    };

    await addDoc(collection(db, this.messagesCol), msgData);

    // Update conversation last message
    const convRef = doc(db, this.conversationsCol, conversationId);
    await updateDoc(convRef, {
      lastMessage: text,
      lastMessageAt: msgData.timestamp
      // Note: unread counts logic should ideally be inside a Cloud Function for security/consistency
    });
  }
}

export const inboxRepository = new InboxRepository();
