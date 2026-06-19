import React from 'react';
import { Modal, View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { MotiView } from 'moti';

interface ChangelogSheetProps {
  isOpen: boolean;
  onClose: () => void;
  version: string;
}

export function ChangelogSheet({ isOpen, onClose, version }: ChangelogSheetProps) {
  return (
    <Modal visible={isOpen} transparent animationType="none" onRequestClose={onClose}>
      <View style={StyleSheet.absoluteFill}>
        {/* Backdrop */}
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose}>
          <MotiView
            from={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'timing', duration: 300 }}
            className="flex-1 bg-black/60"
          />
        </Pressable>

        {/* Sheet */}
        <MotiView
          from={{ translateY: 600 }}
          animate={{ translateY: 0 }}
          exit={{ translateY: 600 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute bottom-0 left-0 right-0 bg-zinc-950 rounded-t-3xl border-t border-zinc-800 flex flex-col max-h-[85%]"
        >
          {/* Header */}
          <View className="p-6 border-b border-zinc-900 flex flex-row items-center justify-between">
            <View>
              <Text className="text-[10px] font-bold tracking-widest text-violet-500 uppercase">What's New</Text>
              <Text className="text-2xl font-black text-zinc-50 mt-1">Version {version}</Text>
            </View>
            <Pressable 
              onPress={onClose}
              className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center active:bg-zinc-800"
            >
              <Text className="text-zinc-400">✕</Text>
            </Pressable>
          </View>

          {/* Content */}
          <ScrollView className="p-6 flex-1">
            <Text className="text-base text-zinc-300 font-medium mb-6 leading-relaxed">
              Welcome to the biggest update to Destric yet! We've completely rebuilt the app from the ground up to bring you a faster, smoother, and more native experience.
            </Text>

            <View className="flex flex-col gap-6 pb-12">
              <View className="flex flex-row gap-4 items-start">
                <View className="w-10 h-10 rounded-full bg-violet-500/20 items-center justify-center mt-1">
                  <Text className="text-xl">🚀</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-base font-bold text-zinc-50 mb-1">Lightning Fast</Text>
                  <Text className="text-sm text-zinc-400 leading-relaxed">
                    Everything is faster. We've switched to a completely native architecture, meaning loading screens and interactions are nearly instant.
                  </Text>
                </View>
              </View>

              <View className="flex flex-row gap-4 items-start">
                <View className="w-10 h-10 rounded-full bg-blue-500/20 items-center justify-center mt-1">
                  <Text className="text-xl">✨</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-base font-bold text-zinc-50 mb-1">Smooth Animations</Text>
                  <Text className="text-sm text-zinc-400 leading-relaxed">
                    Enjoy butter-smooth transitions, tap responses, and scrolling. Every button press and swipe now feels incredibly satisfying.
                  </Text>
                </View>
              </View>

              <View className="flex flex-row gap-4 items-start">
                <View className="w-10 h-10 rounded-full bg-emerald-500/20 items-center justify-center mt-1">
                  <Text className="text-xl">🎨</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-base font-bold text-zinc-50 mb-1">Refreshed Interface</Text>
                  <Text className="text-sm text-zinc-400 leading-relaxed">
                    We've polished our UI with deeper dark modes, vibrant accents, and a much cleaner navigation tab layout at the bottom.
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>

          {/* Footer */}
          <View className="p-4 border-t border-zinc-900 bg-zinc-950 pb-8">
            <Pressable
              onPress={onClose}
            >
              {({ pressed }) => (
                <MotiView
                  animate={{ scale: pressed ? 0.98 : 1 }}
                  transition={{ type: 'timing', duration: 150 }}
                  className="w-full py-4 rounded-2xl items-center justify-center bg-violet-600 active:bg-violet-700"
                >
                  <Text className="font-black text-sm uppercase tracking-wider text-zinc-50">
                    Awesome, Let's Go!
                  </Text>
                </MotiView>
              )}
            </Pressable>
          </View>
        </MotiView>
      </View>
    </Modal>
  );
}
