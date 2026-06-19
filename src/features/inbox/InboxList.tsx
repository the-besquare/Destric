"use client";

import { useConversations } from '../../hooks/useInbox';
import { DestricConversationItem } from '../../components/ui-kit/DestricConversationItem';
import { DestricAsyncBoundary } from '../../components/ui-kit/DestricAsyncBoundary';
import { motion, AnimatePresence } from 'framer-motion';

interface InboxListProps {
  currentUserId: string;
}

export function InboxList({ currentUserId }: InboxListProps) {
  // Real-time hook wrapper
  const { data: conversations } = useConversations(currentUserId);

  if (!conversations?.length) {
    return (
      <div className="flex items-center justify-center py-48 h-full">
        <p className="text-14 text-zinc-500 font-medium">No conversations yet.</p>
      </div>
    );
  }

  return (
    <DestricAsyncBoundary>
      <div className="flex flex-col h-full bg-zinc-950">
        <div className="px-16 py-24 pb-8 sticky top-0 bg-zinc-950/80 backdrop-blur-md z-10 border-b border-zinc-900">
          <h2 className="text-24 font-black text-zinc-50 tracking-tight">Inbox</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto no-scrollbar">
          <AnimatePresence>
            {conversations.map((conv, index) => (
              <motion.div
                key={conv.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
              >
                <DestricConversationItem 
                  conversation={conv} 
                  currentUserId={currentUserId}
                  onClick={() => console.log('Open Conversation', conv.id)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </DestricAsyncBoundary>
  );
}
