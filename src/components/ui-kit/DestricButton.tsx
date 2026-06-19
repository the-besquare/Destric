import React, { forwardRef, ReactNode, useMemo } from 'react';
import { Pressable, PressableProps, ActivityIndicator, Text, View } from 'react-native';
import { MotiView } from 'moti';

export interface DestricButtonProps extends Omit<PressableProps, 'className'> {
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  isLoading?: boolean;
  className?: string;
  textClassName?: string;
}

export const DestricButton = forwardRef<View, DestricButtonProps>(
  ({ children, variant = 'primary', isLoading, className = '', textClassName = '', disabled, ...props }, ref) => {
    
    let variantClasses = '';
    let textVariantClasses = '';
    
    switch (variant) {
      case 'primary':
        variantClasses = 'bg-violet-600 border border-violet-400/20 active:opacity-80'; // Note: NativeWind doesn't support complex gradients out of the box without linear-gradient package, using solid fallback
        textVariantClasses = 'text-zinc-50';
        break;
      case 'outline':
        variantClasses = 'bg-transparent border border-zinc-800 active:border-violet-500/50';
        textVariantClasses = 'text-zinc-300 active:text-violet-400';
        break;
      case 'ghost':
        variantClasses = 'bg-transparent active:bg-zinc-900/50';
        textVariantClasses = 'text-zinc-400 active:text-zinc-50';
        break;
    }

    const isDisabled = disabled || isLoading;

    return (
      <Pressable
        ref={ref}
        disabled={isDisabled}
        className={`
          relative
          flex flex-row items-center justify-center gap-2
          w-full py-4 px-6
          rounded-2xl 
          ${isDisabled ? 'opacity-50' : ''}
          ${variantClasses}
          ${className}
        `}
        {...props}
      >
        {({ pressed }) => (
          <MotiView
            animate={{ scale: pressed && !isDisabled ? 0.98 : 1 }}
            transition={{ type: 'timing', duration: 150, easing: (t) => t * (2 - t) }} // approximation of easeOutCubic
            className="flex-row items-center justify-center gap-2"
          >
            {isLoading ? (
              <ActivityIndicator color={variant === 'primary' ? '#fff' : '#8b5cf6'} />
            ) : typeof children === 'string' ? (
              <Text className={`font-black text-sm uppercase tracking-wider ${textVariantClasses} ${textClassName}`}>
                {children}
              </Text>
            ) : (
              children
            )}
          </MotiView>
        )}
      </Pressable>
    );
  }
);

DestricButton.displayName = 'DestricButton';
