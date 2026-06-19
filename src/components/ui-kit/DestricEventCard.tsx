import React from 'react';
import { View, Text } from 'react-native';
import { EventDocument } from '../../types/models/event.model';
import { DestricCardBase } from './DestricCardBase';

interface DestricEventCardProps {
  event: EventDocument;
  onPress?: () => void;
}

export function DestricEventCard({ event, onPress }: DestricEventCardProps) {
  const { title, description, eventDate, exactLocation, attendeeCount } = event;
  
  const dateStr = new Date(eventDate).toLocaleDateString(undefined, { 
    month: 'short', 
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
  const address = exactLocation?.address || 'Location TBA';

  return (
    <DestricCardBase 
      onPress={onPress} 
      className="flex flex-col justify-between min-h-[160px] bg-zinc-950 border-zinc-800 active:border-violet-500/50"
    >
      <View className="space-y-2">
        <View className="flex flex-row items-start justify-between gap-4">
          <Text className="text-base font-semibold text-zinc-100 flex-1" numberOfLines={1}>
            {title}
          </Text>
          {/* Custom Minimal Calendar Block */}
          <View className="flex-shrink-0 bg-zinc-900 border border-zinc-800 items-center justify-center rounded-lg px-2 py-1 min-w-[48px]">
            <Text className="text-[10px] font-bold text-violet-400 uppercase">Local</Text>
            <Text className="text-xs font-black text-zinc-200">Live</Text>
          </View>
        </View>
        
        <Text className="text-xs text-zinc-400 leading-relaxed mt-2" numberOfLines={2}>
          {description}
        </Text>
      </View>

      <View className="mt-4 space-y-1">
        <Text className="text-[11px] text-zinc-500" numberOfLines={1}>
          📍 {address}
        </Text>
        <Text className="text-[11px] text-zinc-400 font-medium">
          {dateStr} • <Text className="text-violet-400 font-semibold">{attendeeCount} attending</Text>
        </Text>
      </View>
    </DestricCardBase>
  );
}
