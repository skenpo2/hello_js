import { getDb } from '../services/firestore';

export interface StoredNumber {
  phone: string; // E.164 or digits-only
  name?: string;
  active: boolean;
  createdAt: number;
  updatedAt: number;
}

function sanitizePhone(input: string): string {
  // Keep leading + and digits only
  const trimmed = input.trim();
  const plus = trimmed.startsWith('+') ? '+' : '';
  const digits = trimmed.replace(/[^0-9]/g, '');
  return plus + digits;
}

export const numbersRepo = {
  sanitizePhone,
  async addNumber(phoneRaw: string, name?: string): Promise<StoredNumber> {
    const db = getDb();
    const phone = sanitizePhone(phoneRaw);
    const now = Date.now();
    const docRef = db.collection('numbers').doc(phone);
    await docRef.set(
      { phone, name: name?.trim() || undefined, active: true, createdAt: now, updatedAt: now },
      { merge: true }
    );
    const snap = await docRef.get();
    return snap.data() as StoredNumber;
  },
  async removeNumber(phoneRaw: string): Promise<void> {
    const db = getDb();
    const phone = sanitizePhone(phoneRaw);
    await db.collection('numbers').doc(phone).delete();
  },
  async listNumbers(): Promise<StoredNumber[]> {
    const db = getDb();
    const snap = await db.collection('numbers').where('active', '==', true).get();
    return snap.docs.map((d) => d.data() as StoredNumber);
  },
};
