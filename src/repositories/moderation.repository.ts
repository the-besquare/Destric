import { collection, query, where, getDocs, addDoc, getCountFromServer } from 'firebase/firestore';
import { db } from '../lib/firebase/config';
import { ReportDocument, ReportTargetType } from '../types/models/moderation.model';

export class ModerationRepository {
  private collectionName = 'reports';

  async createReport(data: Omit<ReportDocument, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, this.collectionName), data);
    return docRef.id;
  }

  async getPendingReportsByType(targetType: ReportTargetType): Promise<ReportDocument[]> {
    const q = query(
      collection(db, this.collectionName),
      where('targetType', '==', targetType),
      where('status', '==', 'pending')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }) as ReportDocument);
  }

  async getUniqueReporterCount(targetId: string): Promise<number> {
    // Note: To truly count UNIQUE reporters natively without downloading all docs,
    // we would need a Cloud Function to aggregate this on a metadata doc.
    // For now, we fetch the recent pending reports and count unique reporterIds in memory.
    const q = query(
      collection(db, this.collectionName),
      where('targetId', '==', targetId),
      where('status', '==', 'pending')
    );
    const snapshot = await getDocs(q);
    
    const uniqueReporters = new Set<string>();
    snapshot.forEach(doc => {
      uniqueReporters.add(doc.data().reporterId);
    });
    
    return uniqueReporters.size;
  }
}

export const moderationRepository = new ModerationRepository();
