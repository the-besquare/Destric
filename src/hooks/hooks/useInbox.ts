"use client";

import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { onSnapshot } from 'firebase/firestore';
import { inboxRepository } from '../repositories/inbox.repository';
import { ConversationDocument, MessageDocument } from '../types/models/inbox.model';

export function useConversations(userId: string) {
  const queryClient = useQueryClient();
  const queryKey = ['conversations', userId];

  const queryResult = useQuery({
    queryKey,
    // We provide a dummy promise so React Query doesn't complain, 
    // real data comes from onSnapshot
    queryFn: () => new Promise<ConversationDocument[]>(() => {}), 
    staleTime: Infinity,
  });

  useEffect(() => {
    if (!userId) return;

    const q = inboxRepository.getConversationsQuery(userId);
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ConversationDocument));
      queryClient.setQueryData(queryKey, data);
    });

    return () => unsubscribe();
  }, [userId, queryClient]);

  return queryResult;
}

export function useMessages(conversationId: string) {
  const queryClient = useQueryClient();
  const queryKey = ['messages', conversationId];

  const queryResult = useQuery({
    queryKey,
    queryFn: () => new Promise<MessageDocument[]>(() => {}),
    staleTime: Infinity,
  });

  useEffect(() => {
    if (!conversationId) return;

    const q = inboxRepository.getMessagesQuery(conversationId);
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MessageDocument));
      queryClient.setQueryData(queryKey, data);
    });

    return () => unsubscribe();
  }, [conversationId, queryClient]);

  return queryResult;
}
