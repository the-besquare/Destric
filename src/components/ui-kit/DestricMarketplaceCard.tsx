import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { MarketplaceListingDocument } from '../../types/models/marketplace.model';
import { DestricCardBase } from './DestricCardBase';

interface DestricMarketplaceCardProps {
  listing: MarketplaceListingDocument;
  onPress?: () => void;
}

export function DestricMarketplaceCard({ listing, onPress }: DestricMarketplaceCardProps) {
  return (
    <DestricCardBase
      onPress={onPress}
      className="bg-zinc-950 p-0 border border-zinc-900 h-[280px]"
    >
      {/* 60% edge-to-edge image crop */}
      <View className="h-[60%] w-full bg-zinc-900 relative">
        <View className="absolute inset-0 flex items-center justify-center">
          <Text className="text-zinc-600 text-xs font-medium">
            {listing.images?.length > 0 ? 'Image Loaded' : 'No Image'}
          </Text>
        </View>
        
        {/* Overlapping Geometric Price Badge */}
        <View className="absolute -bottom-4 right-4 bg-violet-600 px-4 py-2" style={{ transform: [{ skewX: '-10deg' }] }}>
          <View style={{ transform: [{ skewX: '10deg' }] }}>
            <Text className="text-zinc-50 font-black text-lg tracking-tight">
              {listing.price === 0 ? 'FREE' : `$${listing.price}`}
            </Text>
          </View>
        </View>
      </View>

      <View className="flex-1 p-4 pt-6 flex flex-col justify-between">
        <View>
          <Text className="text-base font-bold text-zinc-50 leading-tight mb-1" numberOfLines={1}>
            {listing.title}
          </Text>
          <Text className="text-xs text-zinc-400 capitalize">
            {listing.category.replace('_', ' ')}
          </Text>
        </View>
        <View className="flex flex-row items-center justify-between">
          <Text className="text-[10px] text-zinc-500 font-medium">{listing.areaHash}</Text>
          <Text className="text-[10px] text-zinc-500 font-medium uppercase tracking-wider">{listing.status}</Text>
        </View>
      </View>
    </DestricCardBase>
  );
}
