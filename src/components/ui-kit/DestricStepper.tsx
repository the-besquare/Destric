import React from 'react';
import { View } from 'react-native';
import { MotiView } from 'moti';

interface DestricStepperProps {
  currentStep: number;
  totalSteps: number;
}

export function DestricStepper({ currentStep, totalSteps }: DestricStepperProps) {
  return (
    <View className="flex flex-row items-center gap-2 w-full">
      {Array.from({ length: totalSteps }).map((_, index) => {
        const isActive = index + 1 === currentStep;
        const isCompleted = index + 1 < currentStep;

        return (
          <View key={index} className="h-1 flex-1 rounded-full bg-zinc-800 overflow-hidden relative">
            <MotiView
              from={{ width: '0%' }}
              animate={{ width: isActive || isCompleted ? '100%' : '0%' }}
              transition={{ type: 'timing', duration: 300 }}
              className={`absolute inset-0 ${isCompleted ? 'bg-zinc-600' : 'bg-violet-500'}`}
            />
          </View>
        );
      })}
    </View>
  );
}
