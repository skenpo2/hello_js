import { getDb } from '../services/firestore';

export interface BroadcastRecord {
  id: string;
  content: string;
  createdAt: number;
  sentCount: number;
  failedCount: number;
}

export const broadcastsRepo = {
  async create(content: string): Promise<BroadcastRecord> {
    const db = getDb();
    const ref = db.collection('broadcasts').doc();
    const record: BroadcastRecord = {
      id: ref.id,
      content,
      createdAt: Date.now(),
      sentCount: 0,
      failedCount: 0,
    };
    await ref.set(record);
    return record;
  },
  async updateCounts(id: string, sentDelta: number, failedDelta: number): Promise<void> {
    const db = getDb();
    const ref = db.collection('broadcasts').doc(id);
    await ref.set({ sentCount: sentDelta, failedCount: failedDelta }, { merge: true });
  },
  async list(): Promise<BroadcastRecord[]> {
    const db = getDb();
    const snap = await db.collection('broadcasts').orderBy('createdAt', 'desc').limit(100).get();
    return snap.docs.map((d) => d.data() as BroadcastRecord);
  },
};
