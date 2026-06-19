import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { DestricAsyncBoundary } from '../../components/ui-kit/DestricAsyncBoundary';
import { communityService } from '../../services/community.service';
import { eventService } from '../../services/event.service';
import { businessService } from '../../services/business.service';
import { DestricCommunityCard } from '../../components/ui-kit/DestricCommunityCard';
import { DestricEventCard } from '../../components/ui-kit/DestricEventCard';
import { DestricBusinessCard } from '../../components/ui-kit/DestricBusinessCard';
import { MotiView } from 'moti';

type Tab = 'communities' | 'events' | 'businesses';

interface ExploreTabsProps {
  areaHash: string;
}

export function ExploreTabs({ areaHash }: ExploreTabsProps) {
  const [activeTab, setActiveTab] = useState<Tab>('communities');
  const tabs: Tab[] = ['communities', 'events', 'businesses'];

  return (
    <View className="flex-1 w-full">
      <View className="px-4 pt-4 pb-2 border-b border-zinc-800 bg-zinc-950 z-10">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 16 }}>
          {tabs.map((tab) => (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(tab)}
              className="relative py-2 px-1"
            >
              <Text className={`text-sm font-medium capitalize ${activeTab === tab ? 'text-violet-500' : 'text-zinc-400'}`}>
                {tab}
              </Text>
              {activeTab === tab && (
                <MotiView
                  from={{ opacity: 0, scaleX: 0.5 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ type: 'timing', duration: 150 }}
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-violet-500 rounded-t-full"
                />
              )}
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View className="flex-1 p-4">
        <DestricAsyncBoundary>
          {activeTab === 'communities' && <CommunitiesGrid areaHash={areaHash} />}
          {activeTab === 'events' && <EventsGrid areaHash={areaHash} />}
          {activeTab === 'businesses' && <BusinessesGrid areaHash={areaHash} />}
        </DestricAsyncBoundary>
      </View>
    </View>
  );
}

function CommunitiesGrid({ areaHash }: { areaHash: string }) {
  const { data, isLoading } = useQuery({
    queryKey: ['communities', areaHash],
    queryFn: () => communityService.getLocalCommunities(areaHash),
  });

  if (isLoading) return <LoadingState />;
  if (!data?.length) return <EmptyState message="No communities found here yet." />;

  return (
    <View className="flex flex-col gap-4">
      {data.map(community => (
        <DestricCommunityCard key={community.id} community={community} />
      ))}
    </View>
  );
}

function EventsGrid({ areaHash }: { areaHash: string }) {
  const { data, isLoading } = useQuery({
    queryKey: ['events', areaHash],
    queryFn: () => eventService.getLocalEvents(areaHash),
  });

  if (isLoading) return <LoadingState />;
  if (!data?.length) return <EmptyState message="No upcoming events in this area." />;

  return (
    <View className="flex flex-col gap-3">
      {data.map(event => (
        <DestricEventCard key={event.id} event={event} />
      ))}
    </View>
  );
}

function BusinessesGrid({ areaHash }: { areaHash: string }) {
  const { data, isLoading } = useQuery({
    queryKey: ['businesses', areaHash],
    queryFn: () => businessService.getLocalBusinesses(areaHash),
  });

  if (isLoading) return <LoadingState />;
  if (!data?.length) return <EmptyState message="No registered businesses here yet." />;

  return (
    <View className="flex flex-col gap-4">
      {data.map(business => (
        <DestricBusinessCard key={business.id} business={business} />
      ))}
    </View>
  );
}

function LoadingState() {
  return (
    <View className="flex items-center justify-center py-12">
      <ActivityIndicator size="small" color="#8b5cf6" />
    </View>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <View className="flex items-center justify-center py-12">
      <Text className="text-sm text-zinc-500">{message}</Text>
    </View>
  );
}
