import React, { useState } from 'react';
import { Modal, View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { MotiView, AnimatePresence } from 'moti';
import { ReportTargetType } from '../../types/models/moderation.model';
import { moderationService } from '../../services/moderation.service';
import { useDestricAnalytics } from '../../hooks/useDestricAnalytics';

interface DestricReportSheetProps {
  isOpen: boolean;
  onClose: () => void;
  targetType: ReportTargetType;
  targetId: string;
  currentUserId: string;
}

const REPORT_REASONS = [
  'Spam or misleading',
  'Inappropriate content',
  'Harassment or bullying',
  'Scam or fraud',
  'Other'
];

export function DestricReportSheet({ isOpen, onClose, targetType, targetId, currentUserId }: DestricReportSheetProps) {
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const analytics = useDestricAnalytics();

  const handleSubmit = async () => {
    if (!selectedReason || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await moderationService.submitReport(targetType, targetId, currentUserId, selectedReason);
      analytics.trackReportSubmitted(targetType, selectedReason);
      onClose(); // In a real app, maybe show a toast here before closing
    } catch (error) {
      console.error('Failed to submit report', error);
      // Handle error visually
    } finally {
      setIsSubmitting(false);
      setSelectedReason(null);
    }
  };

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
          from={{ translateY: 500 }}
          animate={{ translateY: 0 }}
          exit={{ translateY: 500 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute bottom-0 left-0 right-0 bg-zinc-950 rounded-t-3xl border-t border-zinc-800 flex flex-col max-h-[80%]"
        >
          {/* Header */}
          <View className="p-4 border-b border-zinc-900 flex flex-row items-center justify-between">
            <View>
              <Text className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Moderation</Text>
              <Text className="text-lg font-black text-zinc-50 mt-1">Report Issue</Text>
            </View>
            <Pressable 
              onPress={onClose}
              className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center active:bg-zinc-800"
            >
              <Text className="text-zinc-400">✕</Text>
            </Pressable>
          </View>

          {/* Content */}
          <ScrollView className="p-4 flex-1">
            <Text className="text-sm text-zinc-400 mb-4">
              Why are you reporting this {targetType}? Your report is anonymous.
            </Text>

            <View className="flex flex-col gap-2 pb-6">
              {REPORT_REASONS.map((reason) => (
                <Pressable
                  key={reason}
                  onPress={() => setSelectedReason(reason)}
                >
                  {({ pressed }) => (
                    <MotiView
                      animate={{ scale: pressed ? 0.98 : 1 }}
                      transition={{ type: 'timing', duration: 150 }}
                      className={`w-full p-4 rounded-xl border ${
                        selectedReason === reason 
                          ? 'bg-zinc-900 border-zinc-700' 
                          : 'bg-zinc-950 border-zinc-800/60'
                      }`}
                    >
                      <Text className={`text-sm font-semibold ${selectedReason === reason ? 'text-zinc-50' : 'text-zinc-400'}`}>
                        {reason}
                      </Text>
                    </MotiView>
                  )}
                </Pressable>
              ))}
            </View>
          </ScrollView>

          {/* Footer */}
          <View className="p-4 border-t border-zinc-900 bg-zinc-950 pb-8">
            <Pressable
              disabled={!selectedReason || isSubmitting}
              onPress={handleSubmit}
            >
              {({ pressed }) => (
                <MotiView
                  animate={{ scale: pressed && selectedReason && !isSubmitting ? 0.98 : 1 }}
                  transition={{ type: 'timing', duration: 150 }}
                  className={`w-full py-4 rounded-2xl items-center justify-center ${
                    selectedReason 
                      ? 'bg-red-900/40 border border-red-500/30' 
                      : 'bg-zinc-900 border border-zinc-800 opacity-50'
                  }`}
                >
                  <Text className={`font-black text-sm uppercase tracking-wider ${selectedReason ? 'text-red-400' : 'text-zinc-600'}`}>
                    {isSubmitting ? 'Submitting...' : 'Submit Report'}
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
