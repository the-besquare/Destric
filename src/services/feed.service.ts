import { postRepository, PostEntity } from '../repositories/post.repository';
import { DocumentSnapshot } from 'firebase/firestore';

export interface FeedPost {
  id: string;
  areaHash: string;
  type: string;
  authorId: string;
  authorName: string;
  content: string;
  formattedDate: string;
}

export interface FeedPage {
  posts: FeedPost[];
  nextCursor: DocumentSnapshot | null;
}

export class FeedService {
  async fetchAreaFeed(areaHash: string, limit: number, cursor: DocumentSnapshot | null): Promise<FeedPage> {
    const result = await postRepository.getAreaFeed(areaHash, limit, cursor);

    const posts: FeedPost[] = result.data.map((entity: PostEntity) => ({
      id: entity.id,
      areaHash: entity.areaHash,
      type: entity.type.toUpperCase(), // Capitalize for UI
      authorId: entity.authorId,
      authorName: entity.authorName,
      content: entity.content,
      formattedDate: new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric'
      }).format(new Date(entity.createdAt))
    }));

    return {
      posts,
      nextCursor: result.nextCursor
    };
  }
}

export const feedService = new FeedService();
