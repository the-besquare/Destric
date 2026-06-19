import React from 'react';
import { Tabs } from 'expo-router';
import { useColorScheme, View, Text } from 'react-native';
import { Colors } from '@/constants/theme';

function TabBarIcon({ name, color }: { name: string; color: string }) {
  return <Text style={{ color, fontSize: 20 }}>{name}</Text>;
}

export default function AppTabs() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#09090b', // zinc-950
          borderTopColor: '#27272a', // zinc-800
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: '#8b5cf6', // violet-500
        tabBarInactiveTintColor: '#a1a1aa', // zinc-400
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Feed',
          tabBarIcon: ({ color }) => <TabBarIcon name="🏠" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <TabBarIcon name="🔍" color={color} />,
        }}
      />
      <Tabs.Screen
        name="marketplace"
        options={{
          title: 'Market',
          tabBarIcon: ({ color }) => <TabBarIcon name="🏪" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <TabBarIcon name="👤" color={color} />,
        }}
      />
      {/* Hide auth screens from tabs if they exist inside (tabs) by accident, though they shouldn't be here if they are in app/ */}
      <Tabs.Screen
        name="login"
        options={{ href: null }}
      />
      <Tabs.Screen
        name="signup"
        options={{ href: null }}
      />
    </Tabs>
  );
}
