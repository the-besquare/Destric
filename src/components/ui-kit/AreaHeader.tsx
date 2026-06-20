import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function AreaHeader() {
  const insets = useSafeAreaInsets();

  return (
    <View 
      className="bg-slate-900 border-b border-slate-800 px-4 pb-4 flex-row items-center justify-between z-50 shadow-md"
      style={{ paddingTop: insets.top + 16 }}
    >
      <View className="flex-row items-center space-x-3">
        <View className="bg-slate-800 p-2 rounded-full">
          <Ionicons name="location-sharp" size={20} color="#a855f7" />
        </View>
        <View>
          <Text className="text-white font-bold text-lg leading-tight">Kothrud, Pune</Text>
          <View className="flex-row items-center mt-0.5">
            <View className="w-2 h-2 rounded-full bg-green-500 mr-1.5" />
            <Text className="text-slate-400 text-xs font-medium uppercase tracking-wider">Live Radar</Text>
          </View>
        </View>
      </View>

      <View className="flex-row items-center space-x-3">
        <View className="bg-slate-800/80 px-3 py-1.5 rounded-full flex-row items-center border border-slate-700/50">
          <Ionicons name="partly-sunny" size={14} color="#fcd34d" className="mr-1.5" />
          <Text className="text-slate-300 text-xs font-semibold">28°C</Text>
        </View>
        
        <TouchableOpacity className="bg-slate-800 p-2 rounded-full border border-slate-700 active:bg-slate-700">
          <Ionicons name="options" size={20} color="#e2e8f0" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
