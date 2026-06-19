import { collection, query, where, limit, getDocs, getFirestore } from 'firebase/firestore';
import { PostEntity } from './post.repository';

export class SearchRepository {
  private get db() {
    return getFirestore();
  }

  async searchLocal(searchQuery: string, currentAreaHash: string): Promise<PostEntity[]> {
    const postsRef = collection(this.db, 'posts');
    
    // Prefix search in Firestore uses >= and <= \uf8ff
    const searchPrefix = searchQuery.toLowerCase();
    const searchEnd = searchPrefix + '\uf8ff';

    // Note: Firestore requires a composite index for combining equality (areaHash) and range (contentLower)
    const q = query(
      postsRef,
      where('areaHash', '==', currentAreaHash),
      where('contentLower', '>=', searchPrefix),
      where('contentLower', '<=', searchEnd),
      limit(20)
    );

    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as PostEntity[];
  }
}

export const searchRepository = new SearchRepository();
