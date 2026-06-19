import React from 'react';
import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import { MotiView } from 'moti';

const MOCK_PLACES = [
  { id: '1', name: 'Cafe GoodLuck', type: 'Restaurant • Cafe', rating: 4.5, reviews: 126, dist: '500 m', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=400&q=80' },
  { id: '2', name: 'Shree Clinic', type: 'Healthcare', rating: 4.3, reviews: 84, dist: '700 m', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=400&q=80' },
  { id: '3', name: 'Tech Hub', type: 'Coworking', rating: 4.8, reviews: 210, dist: '1.2 km', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80' },
];

export function NearYouSection() {
  return (
    <View className="w-full pt-6 pb-4">
      <View className="flex flex-row justify-between items-center px-4 mb-3">
        <Text className="text-base font-semibold text-zinc-50">Near You</Text>
        <Pressable hitSlop={10}>
          <Text className="text-xs text-violet-500 font-medium active:text-violet-400">See all</Text>
        </Pressable>
      </View>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 16 }}>
        {MOCK_PLACES.map((place) => (
          <Pressable key={place.id}>
            {({ pressed }) => (
              <MotiView 
                animate={{ scale: pressed ? 0.97 : 1 }}
                transition={{ type: 'timing', duration: 150 }}
                className="w-[200px] sm:w-[240px] bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col"
              >
                <View className="h-[120px] bg-zinc-800 w-full relative">
                  <Image source={{ uri: place.image }} className="w-full h-full" style={{ resizeMode: 'cover' }} />
                </View>
                <View className="p-3 flex flex-col gap-1">
                  <Text className="text-sm font-semibold text-zinc-50" numberOfLines={1}>{place.name}</Text>
                  <Text className="text-xs text-zinc-400" numberOfLines={1}>{place.type}</Text>
                  <View className="flex flex-row items-center gap-2 mt-1">
                    <View className="flex flex-row items-center">
                      <Text className="text-yellow-500 text-xs">★ {place.rating}</Text>
                      <Text className="text-zinc-500 text-xs ml-1">({place.reviews})</Text>
                    </View>
                    <Text className="text-zinc-500 text-xs">•</Text>
                    <View className="flex flex-row items-center">
                      <Text className="text-zinc-500 text-xs">{place.dist}</Text>
                    </View>
                  </View>
                </View>
              </MotiView>
            )}
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
