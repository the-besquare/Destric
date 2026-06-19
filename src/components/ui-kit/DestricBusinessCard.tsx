import React from 'react';
import { View, Text } from 'react-native';
import { BusinessDocument } from '../../types/models/business.model';
import { DestricCardBase } from './DestricCardBase';

interface DestricBusinessCardProps {
  business: BusinessDocument;
  onPress?: () => void;
}

export function DestricBusinessCard({ business, onPress }: DestricBusinessCardProps) {
  return (
    <DestricCardBase onPress={onPress} className="flex flex-col gap-4">
      <View className="flex flex-row items-start gap-3">
        <View className="w-12 h-12 rounded-full bg-zinc-800 shrink-0 border-2 border-zinc-700 overflow-hidden relative">
          <View className="absolute inset-0 flex items-center justify-center">
            <Text className="text-[10px] text-zinc-500">Logo</Text>
          </View>
        </View>
        <View className="flex-1 pt-1">
          <View className="flex flex-row items-center gap-1.5 mb-0.5">
            <Text className="text-base font-bold text-zinc-50 truncate" numberOfLines={1}>{business.name}</Text>
            {business.verified && (
              <Text className="text-violet-500 text-sm">✓</Text>
            )}
          </View>
          <Text className="text-xs text-zinc-400 capitalize">{business.category}</Text>
        </View>
        <View className="flex flex-col items-end pt-1">
          <View className="flex flex-row items-center gap-1 text-yellow-500">
            <Text className="text-yellow-500 text-xs">★</Text>
            <Text className="text-xs font-bold text-zinc-50">{business.rating.toFixed(1)}</Text>
          </View>
          <Text className="text-[10px] text-zinc-500">({business.reviewCount})</Text>
        </View>
      </View>
      
      <View className="flex flex-row flex-wrap gap-2">
        {business.services.slice(0, 3).map(service => (
          <View key={service} className="px-2 py-1 rounded-lg bg-zinc-800">
            <Text className="text-zinc-300 text-[10px]">{service}</Text>
          </View>
        ))}
        {business.services.length > 3 && (
          <View className="px-2 py-1 rounded-lg bg-zinc-800">
            <Text className="text-zinc-300 text-[10px]">+{business.services.length - 3}</Text>
          </View>
        )}
      </View>
    </DestricCardBase>
  );
}
