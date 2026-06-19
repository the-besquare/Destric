import React from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { MotiView } from 'moti';

const categories = [
  { id: 'all', label: 'All', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
  { id: 'businesses', label: 'Businesses', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
  { id: 'events', label: 'Events', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
  { id: 'services', label: 'Services', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { id: 'community', label: 'Community', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
];

export function CategoryPills() {
  const [active, setActive] = React.useState('all');

  return (
    <View className="w-full py-2">
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
      >
        {categories.map((cat) => {
          const isActive = active === cat.id;
          return (
            <Pressable
              key={cat.id}
              onPress={() => setActive(cat.id)}
            >
              {({ pressed }) => (
                <MotiView
                  animate={{ 
                    scale: pressed ? 0.95 : 1,
                    opacity: isActive ? 1 : 0.6
                  }}
                  transition={{ type: 'timing', duration: 150 }}
                  className="flex flex-col items-center gap-2"
                >
                  <View className={`w-12 h-12 rounded-full flex items-center justify-center ${isActive ? 'bg-violet-600' : 'bg-zinc-800'}`}>
                    {/* SVG placeholder */}
                    <Text className={isActive ? 'text-white' : 'text-zinc-400'}>Icon</Text>
                  </View>
                  <Text className={`text-xs ${isActive ? 'text-violet-500 font-medium' : 'text-zinc-400'}`}>
                    {cat.label}
                  </Text>
                </MotiView>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
