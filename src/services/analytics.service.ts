import { analyticsRepository } from '../repositories/analytics.repository';

export class AnalyticsService {
  async trackLocalSearch(searchTerm: string, areaHash: string) {
    await analyticsRepository.logCustomEvent('local_search_performed', {
      search_term: searchTerm,
      area_hash: areaHash
    });
  }

  async trackMarketplaceMessageSent(listingId: string, sellerId: string) {
    await analyticsRepository.logCustomEvent('marketplace_message_sent', {
      listing_id: listingId,
      seller_id: sellerId
    });
  }

  async trackCommunityJoined(communityId: string, joinMethod: 'invite' | 'organic') {
    await analyticsRepository.logCustomEvent('community_joined', {
      community_id: communityId,
      join_method: joinMethod
    });
  }

  async trackReportSubmitted(targetType: string, reason: string) {
    await analyticsRepository.logCustomEvent('report_submitted', {
      target_type: targetType,
      reason: reason
    });
  }
}

export const analyticsService = new AnalyticsService();
