import { collection, query, where, getDocs, limit, orderBy, QueryConstraint, doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase/config';
import { MarketplaceListingDocument } from '../types/models/marketplace.model';

export class MarketplaceRepository {
  private collectionName = 'marketplace_listings';

  async getById(id: string): Promise<MarketplaceListingDocument | null> {
    const docRef = doc(db, this.collectionName, id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) return null;
    return { id: snapshot.id, ...snapshot.data() } as MarketplaceListingDocument;
  }

  async getActiveByAreaHash(hash: string, pageSize: number = 20): Promise<MarketplaceListingDocument[]> {
    const constraints: QueryConstraint[] = [
      where('areaHash', '>=', hash),
      where('areaHash', '<=', hash + '\uf8ff'),
      where('status', '==', 'active'),
      orderBy('areaHash'),
      limit(pageSize)
    ];

    const q = query(collection(db, this.collectionName), ...constraints);
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as MarketplaceListingDocument[];
  }
}

export const marketplaceRepository = new MarketplaceRepository();
