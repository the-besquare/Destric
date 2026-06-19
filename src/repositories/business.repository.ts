import { collection, query, where, getDocs, limit, orderBy, QueryConstraint, doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase/config';
import { BusinessDocument } from '../types/models/business.model';

export class BusinessRepository {
  private collectionName = 'businesses';

  async getById(id: string): Promise<BusinessDocument | null> {
    const docRef = doc(db, this.collectionName, id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) return null;
    return { id: snapshot.id, ...snapshot.data() } as BusinessDocument;
  }

  async getByAreaHash(hash: string, category?: string, pageSize: number = 20): Promise<BusinessDocument[]> {
    const constraints: QueryConstraint[] = [
      where('areaHash', '>=', hash),
      where('areaHash', '<=', hash + '\uf8ff'),
      orderBy('areaHash'),
    ];

    if (category) {
      constraints.push(where('category', '==', category));
    }
    
    constraints.push(limit(pageSize));

    const q = query(collection(db, this.collectionName), ...constraints);
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as BusinessDocument[];
  }
}

export const businessRepository = new BusinessRepository();
