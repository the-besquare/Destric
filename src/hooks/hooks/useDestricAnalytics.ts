"use client";

import { useCallback } from 'react';
import { analyticsService } from '../services/analytics.service';

/**
 * Custom hook to cleanly expose strongly-typed analytics events to React components.
 * Prevents UI components from importing the service or repository directly.
 */
export function useDestricAnalytics() {
  
  const trackLocalSearch = useCallback((searchTerm: string, areaHash: string) => {
    analyticsService.trackLocalSearch(searchTerm, areaHash).catch(console.error);
  }, []);

  const trackMarketplaceMessageSent = useCallback((listingId: string, sellerId: string) => {
    analyticsService.trackMarketplaceMessageSent(listingId, sellerId).catch(console.error);
  }, []);

  const trackCommunityJoined = useCallback((communityId: string, joinMethod: 'invite' | 'organic') => {
    analyticsService.trackCommunityJoined(communityId, joinMethod).catch(console.error);
  }, []);

  const trackReportSubmitted = useCallback((targetType: string, reason: string) => {
    analyticsService.trackReportSubmitted(targetType, reason).catch(console.error);
  }, []);

  return {
    trackLocalSearch,
    trackMarketplaceMessageSent,
    trackCommunityJoined,
    trackReportSubmitted
  };
}
