import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { DestricAsyncBoundary } from '../../components/ui-kit/DestricAsyncBoundary';
import { AreaHeader } from '../../components/ui-kit/AreaHeader';
import { DestricUtilityCard, UtilityPost } from '../../components/cards/DestricUtilityCard';

// Dummy data to demonstrate the UI
const DUMMY_POSTS: UtilityPost[] = [
  {
    id: '1',
    type: 'ALERT',
    content: 'Fallen tree blocking the main road near the community center. Traffic is backing up.',
    timestamp: '2m ago',
    distance: '500m away',
    authorName: 'Alex M.'
  },
  {
    id: '2',
    type: 'QUESTION',
    content: 'Does anyone know if the local pharmacy has restocked on basic first-aid kits yet?',
    timestamp: '15m ago',
    distance: '1.2km away',
    authorName: 'Sarah K.'
  },
  {
    id: '3',
    type: 'MARKET',
    content: 'Giving away moving boxes. Stacked outside unit 4B. First come, first served.',
    timestamp: '1h ago',
    distance: '2km away',
    authorName: 'David J.'
  }
];

// Empty state component
const EmptyAreaState = () => (
  <View className="flex-1 items-center justify-center p-8 mt-20">
    <View className="w-16 h-16 rounded-full bg-slate-800 items-center justify-center mb-6 border border-slate-700">
      <Ionicons name="radar-outline" size={32} color="#94a3b8" />
    </View>
    <Text className="text-white text-xl font-bold mb-2 text-center">Your area is quiet.</Text>
    <Text className="text-slate-400 text-base text-center mb-8">
      Be the first to drop an alert or ask a question to your neighbors.
    </Text>
    <TouchableOpacity className="bg-purple-600 px-6 py-3 rounded-xl flex-row items-center active:bg-purple-700 shadow-lg shadow-purple-600/30">
      <Ionicons name="add" size={20} color="white" className="mr-2" />
      <Text className="text-white font-bold text-base">Drop Alert</Text>
    </TouchableOpacity>
  </View>
);

export default function HomeTabScreen() {
  const [isReady, setIsReady] = useState(true); // Simulate ready state
  const [posts, setPosts] = useState<UtilityPost[]>(DUMMY_POSTS);

  return (
    <DestricAsyncBoundary isReady={isReady}>
      <View className="flex-1 bg-slate-950">
        <AreaHeader />
        
        <FlashList
          data={posts}
          renderItem={({ item }) => <DestricUtilityCard post={item} />}
          estimatedItemSize={200}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={EmptyAreaState}
          contentContainerStyle={{ paddingBottom: 100 }} // Space for bottom tab bar
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View className="h-2" />}
        />

        {/* Floating action button (Optional, fits dashboard theme) */}
        <TouchableOpacity className="absolute bottom-6 right-6 w-14 h-14 bg-purple-600 rounded-full items-center justify-center shadow-lg shadow-purple-600/50 active:bg-purple-700 z-50 border border-purple-500/50">
          <Ionicons name="add" size={28} color="white" />
        </TouchableOpacity>
      </View>
    </DestricAsyncBoundary>
  );
}
