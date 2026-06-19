import React, { forwardRef, useState } from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { MotiView } from 'moti';

export interface DestricInputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerClassName?: string;
}

export const DestricInput = forwardRef<TextInput, DestricInputProps>(
  ({ label, error, className = '', containerClassName = '', ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
      <View className={`flex flex-col gap-2 w-full relative ${containerClassName}`}>
        {label ? (
          <Text className="text-[12px] font-bold text-zinc-400 uppercase tracking-widest pl-1">
            {label}
          </Text>
        ) : null}
        
        <MotiView
          animate={{
            borderColor: error ? '#ef4444' : isFocused ? '#8b5cf6' : '#27272a',
            scale: isFocused ? 1.01 : 1,
          }}
          transition={{ type: 'timing', duration: 150 }}
          className={`
            w-full 
            bg-zinc-900 
            rounded-2xl 
            border 
            ${className}
          `}
        >
          <TextInput
            ref={ref}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            placeholderTextColor="#52525b" // zinc-600
            className="text-zinc-50 px-4 py-4 w-full h-full"
            {...props}
          />
        </MotiView>

        {error ? (
          <Text className="text-[12px] font-semibold text-red-400 pl-1">
            {error}
          </Text>
        ) : null}
      </View>
    );
  }
);

DestricInput.displayName = 'DestricInput';
