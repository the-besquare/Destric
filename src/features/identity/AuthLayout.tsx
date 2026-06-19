import React, { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <View className="flex-1 bg-zinc-950 flex-col justify-center items-center p-4 relative">
      {/* Background ambient glows (using simple opacity views since blur is complex in React Native) */}
      <View className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] bg-violet-600/10 rounded-full" />
      <View className="absolute bottom-[-10%] right-[-10%] w-[300px] h-[300px] bg-violet-900/10 rounded-full" />
      
      <View className="w-full max-w-[400px] z-10">
        <View className="mb-8 items-center">
          <Text className="text-3xl font-black tracking-tighter text-zinc-50 mb-2">
            DESTRIC<Text className="text-violet-500">.</Text>
          </Text>
          <Text className="text-sm font-medium text-zinc-400">
            The local-first community engine.
          </Text>
        </View>
        
        {/* Glass pane centering */}
        <View className="bg-zinc-900/80 border border-zinc-800/80 p-8 rounded-3xl">
          {children}
        </View>
      </View>
    </View>
  );
}
