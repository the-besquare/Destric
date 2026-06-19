import { marketplaceRepository } from '../repositories/marketplace.repository';
import { MarketplaceListingDocument } from '../types/models/marketplace.model';

export class MarketplaceService {
  async getLocalListings(areaHash: string): Promise<MarketplaceListingDocument[]> {
    return await marketplaceRepository.getActiveByAreaHash(areaHash);
  }
}

export const marketplaceService = new MarketplaceService();
