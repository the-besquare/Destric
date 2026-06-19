import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { CategoryPills } from '../components/ui-kit/CategoryPills';
import { NearYouSection } from '../features/local/NearYouSection';
import { AreaFeed } from '../features/area/AreaFeed';
import { DestricSearchBar } from '../components/ui-kit/DestricSearchBar';

export default function LocalFeedScreen() {
  return (
    <>
      <StatusBar style="light" />
      <SafeAreaView style={{ flex: 1, backgroundColor: '#09090b' }}>
        <ScrollView 
          className="flex-1 w-full"
          contentContainerStyle={{ paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="px-4 pt-4">
            <DestricSearchBar 
              currentAreaName="Kothrud"
              onSearch={(q) => console.log('Searching:', q)} 
            />
          </View>
          
          <View className="mt-4">
            <CategoryPills />
          </View>
          
          <NearYouSection />

          <View className="px-4 mt-2">
            <View className="flex flex-row justify-between items-center mb-4">
              <Text className="text-base font-semibold text-zinc-50">Local Updates</Text>
              <Text className="text-xs text-zinc-400">See all</Text>
            </View>
            <AreaFeed areaHash="te7u" areaName="Kothrud" />
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
