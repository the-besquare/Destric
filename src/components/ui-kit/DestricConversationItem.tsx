"use client";

import { motion } from 'framer-motion';
import { ConversationDocument } from '../../types/models/inbox.model';

interface DestricConversationItemProps {
  conversation: ConversationDocument;
  currentUserId: string;
  onClick?: () => void;
}

export function DestricConversationItem({ conversation, currentUserId, onClick }: DestricConversationItemProps) {
  const unreadCount = conversation.unreadCount[currentUserId] || 0;
  
  // Format timestamp (basic implementation)
  const time = new Date(conversation.lastMessageAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className="w-full flex items-center p-16 hover:bg-zinc-900/50 transition-colors border-b border-zinc-900/50 text-left"
    >
      {/* Context Visual Snapshot */}
      <div className="relative mr-16 shrink-0">
        <div className="w-56 h-56 rounded-16 bg-zinc-800 border-2 border-zinc-950 overflow-hidden relative z-0">
          <div className="absolute inset-0 flex items-center justify-center text-10 text-zinc-600 font-bold bg-violet-500/10">
            IMG
          </div>
        </div>
        {/* User Avatar overlapping the context image */}
        <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-zinc-700 border-2 border-zinc-950 z-10 flex items-center justify-center text-8 text-zinc-300">
          U
        </div>
      </div>

      <div className="flex-1 min-w-0 pr-16">
        <div className="flex justify-between items-baseline mb-4">
          <h4 className="text-14 font-bold text-zinc-50 truncate pr-8">
            {conversation.contextSnapshot.title}
          </h4>
          <span className={`text-10 shrink-0 ${unreadCount > 0 ? 'text-violet-500 font-bold' : 'text-zinc-500'}`}>
            {time}
          </span>
        </div>
        
        <div className="flex items-center gap-8">
          <span className="px-6 py-2 rounded-4 bg-zinc-800 text-zinc-400 text-8 font-bold uppercase tracking-wider shrink-0">
            {conversation.contextType}
          </span>
          <p className={`text-12 truncate ${unreadCount > 0 ? 'text-zinc-50 font-semibold' : 'text-zinc-400'}`}>
            {conversation.lastMessage}
          </p>
        </div>
      </div>

      {unreadCount > 0 && (
        <div className="w-20 h-20 rounded-full bg-violet-600 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(139,92,246,0.5)]">
          <span className="text-10 font-black text-white">{unreadCount}</span>
        </div>
      )}
    </motion.button>
  );
}
