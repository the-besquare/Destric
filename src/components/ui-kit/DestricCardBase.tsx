import React, { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { MotiView } from 'moti';

interface DestricCardBaseProps {
  children: ReactNode;
  onPress?: () => void;
  className?: string;
}

export function DestricCardBase({ children, onPress, className = '' }: DestricCardBaseProps) {
  return (
    <Pressable onPress={onPress}>
      {({ pressed }) => (
        <MotiView
          animate={{ scale: pressed ? 0.98 : 1 }}
          transition={{ type: 'timing', duration: 150, easing: (t) => t * (2 - t) }}
          className={`
            bg-zinc-900 
            rounded-3xl 
            p-4 
            border border-zinc-800 
            overflow-hidden 
            relative
            ${pressed ? 'border-violet-500/50' : ''}
            ${className}
          `}
        >
          {children}
        </MotiView>
      )}
    </Pressable>
  );
}
