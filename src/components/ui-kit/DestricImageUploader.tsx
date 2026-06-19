import React, { useState } from 'react';
import { View, Text, Pressable, Image } from 'react-native';
import { MotiView, AnimatePresence } from 'moti';

interface DestricImageUploaderProps {
  onImagesSelected: (files: any[]) => void;
  maxFiles?: number;
  maxSizeMB?: number;
}

export function DestricImageUploader({ 
  onImagesSelected, 
  maxFiles = 5, 
  maxSizeMB = 5 
}: DestricImageUploaderProps) {
  const [previews, setPreviews] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  // In a real app, you would use expo-image-picker here
  const handlePress = () => {
    // Mock functionality for now
    setError('Use expo-image-picker in a real environment to select photos');
  };

  const removePreview = (index: number) => {
    setPreviews(prev => {
      const updated = [...prev];
      updated.splice(index, 1);
      return updated;
    });
  };

  return (
    <View className="w-full flex flex-col gap-4">
      <Pressable
        onPress={handlePress}
        className="relative w-full h-32 rounded-2xl border-2 border-dashed border-zinc-800 bg-zinc-900/50 flex flex-col items-center justify-center overflow-hidden active:border-zinc-700"
      >
        <View className="items-center justify-center pointer-events-none">
          <Text className="text-sm font-bold text-zinc-300">
            Tap to select images
          </Text>
          <Text className="text-xs text-zinc-500 mt-1">
            Up to {maxFiles} files, {maxSizeMB}MB max
          </Text>
        </View>
      </Pressable>

      <AnimatePresence>
        {error && (
          <MotiView 
            from={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-red-500/10 p-3 rounded-xl overflow-hidden"
          >
            <Text className="text-xs font-medium text-red-400">
              {error}
            </Text>
          </MotiView>
        )}
      </AnimatePresence>

      {previews.length > 0 && (
        <View className="flex flex-row flex-wrap gap-2">
          <AnimatePresence>
            {previews.map((preview, index) => (
              <MotiView
                key={preview + index}
                from={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="relative w-[23%] aspect-square rounded-xl overflow-hidden bg-zinc-800 border border-zinc-800/80"
              >
                <Image source={{ uri: preview }} className="w-full h-full" style={{ resizeMode: 'cover' }} />
                <Pressable
                  onPress={() => removePreview(index)}
                  className="absolute top-1 right-1 w-5 h-5 bg-black/60 rounded-full flex items-center justify-center active:bg-red-500"
                >
                  <Text className="text-white text-[10px] font-bold">✕</Text>
                </Pressable>
              </MotiView>
            ))}
          </AnimatePresence>
        </View>
      )}
    </View>
  );
}
