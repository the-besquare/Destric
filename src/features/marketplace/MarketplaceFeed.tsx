import React from 'react';
import { View, Text } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { marketplaceService } from '../../services/marketplace.service';
import { DestricMarketplaceCard } from '../../components/ui-kit/DestricMarketplaceCard';
import { DestricAsyncBoundary } from '../../components/ui-kit/DestricAsyncBoundary';

interface MarketplaceFeedProps {
  areaHash: string;
}

export function MarketplaceFeed({ areaHash }: MarketplaceFeedProps) {
  const { data } = useQuery({
    queryKey: ['marketplace', areaHash],
    queryFn: () => marketplaceService.getLocalListings(areaHash),
  });

  if (!data?.length) {
    return (
      <View className="flex items-center justify-center py-16">
        <Text className="text-sm text-zinc-500 font-medium">No marketplace listings in this area yet.</Text>
      </View>
    );
  }

  return (
    <DestricAsyncBoundary>
      <View className="flex flex-row flex-wrap justify-between px-4">
        {data.map(listing => (
          <View key={listing.id} className="w-[48%] mb-4">
            <DestricMarketplaceCard 
              listing={listing} 
              onClick={() => console.log('Open Listing', listing.id)}
            />
          </View>
        ))}
      </View>
    </DestricAsyncBoundary>
  );
}
