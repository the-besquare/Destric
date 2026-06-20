import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface UtilityPost {
  id: string;
  type: 'ALERT' | 'QUESTION' | 'MARKET' | 'EVENT';
  content: string;
  timestamp: string;
  distance: string;
  authorName: string;
}

export function DestricUtilityCard({ post }: { post: UtilityPost }) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'ALERT': return 'text-red-400 bg-red-400/10 border-red-400/20';
      case 'QUESTION': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      case 'MARKET': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'EVENT': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  const getPrimaryActionLabel = (type: string) => {
    switch (type) {
      case 'ALERT': return 'I can help';
      case 'QUESTION': return 'Answer';
      case 'MARKET': return 'Message';
      case 'EVENT': return 'RSVP';
      default: return 'Useful';
    }
  };

  const typeStyles = getTypeColor(post.type);

  return (
    <View className="bg-slate-900 border-b border-slate-800 p-4">
      {/* Header strict layout */}
      <View className="flex-row justify-between items-center mb-3">
        <View className={`px-2 py-1 rounded-md border ${typeStyles}`}>
          <Text className="text-[10px] font-bold tracking-widest">{post.type}</Text>
        </View>
        <Text className="text-slate-500 text-xs font-medium">
          {post.timestamp} • {post.distance}
        </Text>
      </View>

      {/* Content */}
      <View className="mb-4">
        <Text className="text-white text-base leading-relaxed">
          {post.content}
        </Text>
      </View>

      {/* Footer/Actions (Utility first) */}
      <View className="flex-row items-center justify-between mt-2 pt-3 border-t border-slate-800/50">
        <View className="flex-row items-center">
          <View className="w-6 h-6 rounded-full bg-slate-800 items-center justify-center mr-2 border border-slate-700">
            <Ionicons name="person" size={12} color="#94a3b8" />
          </View>
          <Text className="text-slate-400 text-sm font-medium">{post.authorName}</Text>
        </View>

        <View className="flex-row space-x-2">
          <TouchableOpacity className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700 active:bg-slate-700">
            <Text className="text-slate-300 text-sm font-semibold">Useful</Text>
          </TouchableOpacity>
          
          <TouchableOpacity className="bg-purple-600 px-4 py-2 rounded-lg active:bg-purple-700">
            <Text className="text-white text-sm font-bold">{getPrimaryActionLabel(post.type)}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
