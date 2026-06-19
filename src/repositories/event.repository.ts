import { collection, query, where, getDocs, limit, orderBy, QueryConstraint, doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase/config';
import { EventDocument } from '../types/models/event.model';

export class EventRepository {
  private collectionName = 'events';

  async getById(id: string): Promise<EventDocument | null> {
    const docRef = doc(db, this.collectionName, id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) return null;
    return { id: snapshot.id, ...snapshot.data() } as EventDocument;
  }

  async getByAreaHash(hash: string, pageSize: number = 20): Promise<EventDocument[]> {
    const now = Date.now();
    const constraints: QueryConstraint[] = [
      where('areaHash', '>=', hash),
      where('areaHash', '<=', hash + '\uf8ff'),
      orderBy('areaHash'), // Required when using inequality filters
      limit(pageSize)
    ];

    // Note: Firestore requires a composite index if we also order by eventDate alongside the areaHash inequality
    const q = query(collection(db, this.collectionName), ...constraints);
    const snapshot = await getDocs(q);
    
    // We filter upcoming events in memory or we can rely on composite indexes later
    return snapshot.docs
      .map(doc => ({ id: doc.id, ...doc.data() }) as EventDocument)
      .filter(event => event.eventDate >= now)
      .sort((a, b) => a.eventDate - b.eventDate);
  }
}

export const eventRepository = new EventRepository();
