import React from 'react';
import { View, Text } from 'react-native';
import { CommunityDocument } from '../../types/models/community.model';
import { DestricCardBase } from './DestricCardBase';

interface DestricCommunityCardProps {
  community: CommunityDocument;
  onPress?: () => void;
}

export function DestricCommunityCard({ community, onPress }: DestricCommunityCardProps) {
  const { name, description, memberCount, visibility, city } = community;
  
  return (
    <DestricCardBase 
      onPress={onPress} 
      className="relative overflow-hidden bg-zinc-900 border-zinc-800/60 active:border-violet-500/40"
    >
      {/* Absolute Geometric Badge */}
      <View className="absolute top-0 right-0 bg-violet-600/10 px-3 py-1 rounded-bl-2xl border-l border-b border-violet-500/20 z-10">
        <Text className="text-violet-400 text-[10px] uppercase tracking-wider font-bold">
          {visibility}
        </Text>
      </View>

      <View className="space-y-3">
        <View>
          <Text className="text-[11px] font-bold text-violet-400/80 uppercase tracking-wide">{city}</Text>
          <Text className="text-base font-semibold text-zinc-100 mt-0.5">
            {name}
          </Text>
        </View>

        <Text className="text-zinc-400 text-sm font-normal leading-relaxed" numberOfLines={2}>
          {description}
        </Text>

        <View className="pt-2 border-t border-zinc-800 flex flex-row items-center justify-between mt-2">
          <View className="flex flex-row items-center gap-1.5">
            {/* Note: pulse animation requires Moti, using simple view for now */}
            <View className="w-1.5 h-1.5 rounded-full bg-violet-500" />
            <Text className="text-xs text-zinc-500">
              <Text className="font-medium text-zinc-400">{memberCount.toLocaleString()}</Text> local members
            </Text>
          </View>
        </View>
      </View>
    </DestricCardBase>
  );
}
