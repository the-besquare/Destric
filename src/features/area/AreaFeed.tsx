import React from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { useInfiniteQuery } from '@tanstack/react-query';
import { feedService } from '../../services/feed.service';
import { DestricPostCard } from '../../components/ui-kit/DestricPostCard';
import { DestricAsyncBoundary } from '../../components/ui-kit/DestricAsyncBoundary';
import { DocumentSnapshot } from 'firebase/firestore';

interface AreaFeedProps {
  areaHash: string;
  areaName: string;
}

function FeedContent({ areaHash, areaName }: AreaFeedProps) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status
  } = useInfiniteQuery({
    queryKey: ['areaFeed', areaHash],
    queryFn: ({ pageParam = null }) => feedService.fetchAreaFeed(areaHash, 10, pageParam as DocumentSnapshot | null),
    initialPageParam: null as DocumentSnapshot | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
  });

  if (status === 'success' && data.pages[0].posts.length === 0) {
    return (
      <View className="w-full py-16 flex flex-col items-center justify-center text-center">
        <View className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mb-4">
          <Text className="text-zinc-500 text-2xl">📭</Text>
        </View>
        <Text className="text-base font-semibold text-zinc-50 mb-2">It's quiet here.</Text>
        <Text className="text-sm text-zinc-400">Be the first to post in {areaName}</Text>
      </View>
    );
  }

  return (
    <View className="flex flex-col gap-4 w-full">
      {data?.pages.map((page, i) => (
        <React.Fragment key={i}>
          {page.posts.map((post) => (
            <DestricPostCard
              key={post.id}
              id={post.id}
              areaName={areaName}
              type={post.type}
              authorName={post.authorName}
              content={post.content}
              timestamp={post.formattedDate}
            />
          ))}
        </React.Fragment>
      ))}

      <View className="w-full py-4 flex items-center justify-center">
        {isFetchingNextPage ? (
          <ActivityIndicator size="small" color="#8b5cf6" />
        ) : hasNextPage ? (
          <Pressable 
            onPress={() => fetchNextPage()}
            className="px-6 py-3 rounded-full border border-zinc-800 bg-zinc-900 active:bg-zinc-800"
          >
            <Text className="text-zinc-300 text-sm font-medium">Load More</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

export function AreaFeed({ areaHash, areaName }: AreaFeedProps) {
  return (
    <DestricAsyncBoundary>
      <FeedContent areaHash={areaHash} areaName={areaName} />
    </DestricAsyncBoundary>
  );
}
