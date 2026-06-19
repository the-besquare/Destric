import React, { ReactNode, Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { View, Text, Pressable } from 'react-native';
import { MotiView, AnimatePresence } from 'moti';

interface DestricAsyncBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  isOffline?: boolean;
  isCached?: boolean;
}

function ErrorFallback({ error, resetErrorBoundary }: { error: Error, resetErrorBoundary: () => void }) {
  return (
    <MotiView 
      from={{ opacity: 0, translateY: 12 }}
      animate={{ opacity: 1, translateY: 0 }}
      exit={{ opacity: 0, translateY: -12 }}
      transition={{ type: 'timing', duration: 300, easing: (t) => t * (2 - t) }}
      className="p-4 md:p-6 bg-zinc-900 border border-zinc-800 rounded-2xl flex flex-col items-center justify-center text-center max-w-md mx-auto my-8"
    >
      <View className="w-12 h-12 rounded-full bg-red-900/30 flex items-center justify-center mb-4">
        {/* SVG placeholder */}
        <Text className="text-red-500">❌</Text>
      </View>
      <Text className="text-base font-semibold text-zinc-50 mb-2">Something went wrong</Text>
      <Text className="text-xs text-zinc-400 mb-6 max-w-[200px]" numberOfLines={1}>{error.message}</Text>
      <Pressable 
        onPress={resetErrorBoundary}
        className="px-6 py-3 bg-violet-600 rounded-full active:bg-violet-500"
      >
        <Text className="text-zinc-50 font-medium">Try again</Text>
      </Pressable>
    </MotiView>
  );
}

function LoadingSkeleton() {
  return (
    <MotiView
      from={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ type: 'timing', duration: 300 }}
      className="w-full flex flex-col gap-4 p-4"
    >
      <View className="h-12 w-full bg-zinc-800 rounded-xl opacity-50" />
      <View className="h-6 w-3/4 bg-zinc-800 rounded-xl opacity-50" />
      <View className="h-6 w-1/2 bg-zinc-800 rounded-xl opacity-50" />
    </MotiView>
  );
}

export function DestricAsyncBoundary({ 
  children, 
  fallback = <LoadingSkeleton />,
  isOffline = false,
  isCached = false
}: DestricAsyncBoundaryProps) {
  return (
    <View className="relative w-full h-full flex-1">
      <AnimatePresence>
        {(isOffline || isCached) && (
          <MotiView 
            from={{ opacity: 0, translateY: -20 }}
            animate={{ opacity: 1, translateY: 0 }}
            exit={{ opacity: 0, translateY: -20 }}
            transition={{ type: 'timing', duration: 300 }}
            className="absolute top-0 left-0 right-0 z-50 flex items-center justify-center p-2"
            pointerEvents="none"
          >
            <View className="bg-zinc-800/90 border border-zinc-700 shadow-lg rounded-full px-4 py-2 flex flex-row items-center gap-2" pointerEvents="auto">
              <View className="w-2 h-2 rounded-full bg-violet-500" />
              <Text className="text-xs font-medium text-zinc-200">
                {isOffline ? "Offline mode" : "Showing cached content"}
              </Text>
            </View>
          </MotiView>
        )}
      </AnimatePresence>
      
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <Suspense fallback={fallback}>
          {children}
        </Suspense>
      </ErrorBoundary>
    </View>
  );
}
