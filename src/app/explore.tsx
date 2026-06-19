import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { ExploreTabs } from '../features/explore/ExploreTabs';

export default function ExploreScreen() {
  const currentAreaHash = 'tdr1';

  return (
    <>
      <StatusBar style="light" />
      <SafeAreaView style={{ flex: 1, backgroundColor: '#09090b' }}>
        <View className="flex-1 w-full">
          {/* Visual Header block */}
          <View className="px-4 pt-8 pb-4 space-y-4">
            <View className="flex flex-row items-center gap-2 mb-2">
              <View className="h-2 w-2 rounded-full bg-violet-500 shadow-sm shadow-violet-500/50" />
              <Text className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                Hyper-Local Discovery
              </Text>
            </View>
            <Text className="text-2xl font-black tracking-tight text-zinc-100">
              Explore Your <Text className="text-violet-400">Neighborhood</Text>
            </Text>
            <Text className="text-zinc-400 text-xs leading-relaxed mt-2">
              Switch between real-time local networks, upcoming open-door gatherings, and verified service providers mapped directly around your area zone.
            </Text>
          </View>

          {/* Main Tab Element Content Container */}
          <View className="flex-1 mt-2">
            <ExploreTabs areaHash={currentAreaHash} />
          </View>
        </View>
      </SafeAreaView>
    </>
  );
}
