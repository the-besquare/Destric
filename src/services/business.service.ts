import { businessRepository } from '../repositories/business.repository';
import { BusinessDocument } from '../types/models/business.model';

export class BusinessService {
  async getLocalBusinesses(areaHash: string, category?: string): Promise<BusinessDocument[]> {
    // We can add caching or analytics tracking here before hitting the repo
    return await businessRepository.getByAreaHash(areaHash, category);
  }
}

export const businessService = new BusinessService();
