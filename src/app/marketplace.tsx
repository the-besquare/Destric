import React from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { MarketplaceFeed } from '../features/marketplace/MarketplaceFeed';

export default function MarketplaceScreen() {
  const currentAreaHash = 'tdr1';

  return (
    <>
      <StatusBar style="light" />
      <SafeAreaView style={{ flex: 1, backgroundColor: '#09090b' }}>
        <ScrollView className="flex-1 w-full" contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
          {/* Header section optimized for asymmetrical typography layout */}
          <View className="px-4 pt-8 flex flex-col gap-4 border-b border-zinc-900 pb-6">
            <View className="space-y-2">
              <View className="flex flex-row items-center gap-2 mb-2">
                <View className="h-2 w-2 rounded-full bg-violet-500 shadow-sm shadow-violet-500/50" />
                <Text className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                  P2P Exchange Network
                </Text>
              </View>
              <Text className="text-2xl font-black tracking-tight text-zinc-100">
                Area <Text className="text-violet-400">Marketplace</Text>
              </Text>
              <Text className="text-zinc-400 text-xs leading-relaxed mt-2">
                Direct localized transactions. Click any item listing to securely initialize a context-isolated discussion instantly with the provider.
              </Text>
            </View>

            {/* Custom, bespoke control button matching the premium layout definitions */}
            <Pressable className="self-start px-4 py-3 bg-violet-600 active:bg-violet-700 active:scale-95 rounded-xl border border-violet-500/20">
              <Text className="text-zinc-100 font-bold text-xs uppercase tracking-wider">
                + Create Listing
              </Text>
            </Pressable>
          </View>

          {/* Infinite Grid Insertion Point */}
          <View className="mt-8">
            <MarketplaceFeed areaHash={currentAreaHash} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
