import React, { useState } from 'react';
import { ScrollView, View, Text, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ChangelogSheet } from '../components/ui-kit/ChangelogSheet';

const stats = [
  { label: 'Posts', value: '12' },
  { label: 'Communities', value: '8' },
  { label: 'Following', value: '34' },
  { label: 'Followers', value: '128' },
];

const menuItems = [
  { label: 'My Businesses', icon: '🏢' },
  { label: 'My Listings', icon: '🏷️' },
  { label: 'My Events', icon: '📅' },
  { label: 'Saved Items', icon: '🔖' },
  { label: 'Wallet', icon: '💳' },
  { label: 'Settings', icon: '⚙️' },
];

export default function ProfileScreen() {
  const [isChangelogOpen, setIsChangelogOpen] = useState(false);

  return (
    <>
      <StatusBar style="light" />
      <SafeAreaView style={{ flex: 1, backgroundColor: '#09090b' }}>
        <ScrollView className="flex-1 w-full" contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
          {/* Profile Header Block */}
          <View className="bg-zinc-900 rounded-b-3xl pt-6 pb-8 flex flex-col items-center">
            <View className="w-20 h-20 rounded-full border-2 border-violet-500 overflow-hidden mb-4 shadow-lg shadow-violet-500/30">
              <Image 
                source={{ uri: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=400&q=80" }} 
                className="w-full h-full"
                style={{ resizeMode: 'cover' }}
              />
            </View>
            <Text className="text-xl font-bold text-zinc-50">Rahul Deshmukh</Text>
            <Text className="text-sm text-zinc-400 mb-4">@rahul.d</Text>
            
            <Pressable className="px-6 py-2 bg-zinc-800 border border-zinc-700 rounded-full active:bg-zinc-700">
              <Text className="text-xs font-medium text-zinc-50">View Profile</Text>
            </Pressable>

            <View className="flex flex-row w-full px-8 justify-between mt-8">
              {stats.map(s => (
                <View key={s.label} className="flex flex-col items-center">
                  <Text className="text-base font-bold text-zinc-50">{s.value}</Text>
                  <Text className="text-[10px] text-zinc-400">{s.label}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Menu List */}
          <View className="flex flex-col px-4 mt-6 gap-2">
            {menuItems.map(item => (
              <Pressable 
                key={item.label} 
                className="flex flex-row items-center justify-between w-full p-4 rounded-2xl active:bg-zinc-900 border border-transparent active:border-zinc-800"
              >
                <View className="flex flex-row items-center gap-4">
                  <Text className="text-xl">{item.icon}</Text>
                  <Text className="text-sm font-medium text-zinc-50">{item.label}</Text>
                </View>
                <Text className="text-zinc-500">›</Text>
              </Pressable>
            ))}
          </View>

          {/* App Version Info */}
          <View className="flex flex-row justify-center mt-12 mb-6">
            <Pressable 
              onPress={() => setIsChangelogOpen(true)}
              className="py-2 px-4 rounded-full active:bg-zinc-900"
            >
              <Text className="text-xs font-semibold text-zinc-600 tracking-wider">
                Destric App Version 3.0.0
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>

      <ChangelogSheet 
        isOpen={isChangelogOpen} 
        onClose={() => setIsChangelogOpen(false)} 
        version="3.0.0" 
      />
    </>
  );
}
