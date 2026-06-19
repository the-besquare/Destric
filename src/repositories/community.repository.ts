import { collection, query, where, getDocs, limit, orderBy, QueryConstraint, doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase/config';
import { CommunityDocument } from '../types/models/community.model';

export class CommunityRepository {
  private collectionName = 'communities';

  async getById(id: string): Promise<CommunityDocument | null> {
    const docRef = doc(db, this.collectionName, id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) return null;
    return { id: snapshot.id, ...snapshot.data() } as CommunityDocument;
  }

  async getByAreaHash(hash: string, pageSize: number = 20): Promise<CommunityDocument[]> {
    const constraints: QueryConstraint[] = [
      where('areaHash', '>=', hash),
      where('areaHash', '<=', hash + '\uf8ff'),
      orderBy('areaHash'), // Required when using inequality filters
      limit(pageSize)
    ];

    const q = query(collection(db, this.collectionName), ...constraints);
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as CommunityDocument[];
  }
}

export const communityRepository = new CommunityRepository();
