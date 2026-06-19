import React from 'react';
import { View, Text } from 'react-native';
import { DestricCardBase } from './DestricCardBase';

export interface DestricPostCardProps {
  id: string;
  areaName: string;
  type: string;
  authorName: string;
  content: string;
  timestamp: string;
  onPress?: () => void;
}

export function DestricPostCard({ areaName, type, authorName, content, timestamp, onPress }: DestricPostCardProps) {
  return (
    <DestricCardBase 
      onPress={onPress}
      className="w-full bg-zinc-900 border border-zinc-800 p-4 flex flex-col gap-3"
    >
      <View className="flex flex-row justify-between items-center">
        <View className="flex flex-row items-center gap-2">
          <View className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
            <Text className="font-semibold text-xs text-violet-500">
              {authorName.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View>
            <Text className="text-sm font-medium text-zinc-50">{authorName}</Text>
            <View className="flex flex-row items-center gap-1">
              <Text className="text-violet-500 text-xs font-medium">{type}</Text>
              <Text className="text-xs text-zinc-400">•</Text>
              <Text className="text-xs text-zinc-400">{areaName}</Text>
            </View>
          </View>
        </View>
        <Text className="text-xs text-zinc-500">{timestamp}</Text>
      </View>

      <Text className="text-sm text-zinc-200 leading-relaxed">
        {content}
      </Text>
    </DestricCardBase>
  );
}
