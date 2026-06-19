import { collection, query, where, orderBy, limit as limitClause, startAfter, getDocs, DocumentSnapshot, getFirestore } from 'firebase/firestore';

export interface PostEntity {
  id: string;
  areaHash: string;
  type: 'utility' | 'event' | 'alert' | 'discussion';
  authorId: string;
  authorName: string;
  content: string;
  createdAt: number; // Unix timestamp
}

export interface PaginatedResult<T> {
  data: T[];
  nextCursor: DocumentSnapshot | null;
}

export class PostRepository {
  private get db() {
    return getFirestore();
  }

  async getAreaFeed(areaHash: string, limit: number, cursor: DocumentSnapshot | null): Promise<PaginatedResult<PostEntity>> {
    const postsRef = collection(this.db, 'posts');
    
    let q = query(
      postsRef,
      where('areaHash', '==', areaHash),
      orderBy('createdAt', 'desc'),
      limitClause(limit)
    );

    if (cursor) {
      q = query(q, startAfter(cursor));
    }

    const snapshot = await getDocs(q);
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as PostEntity[];

    const nextCursor = snapshot.docs.length === limit ? snapshot.docs[snapshot.docs.length - 1] : null;

    return {
      data,
      nextCursor
    };
  }
}

export const postRepository = new PostRepository();
