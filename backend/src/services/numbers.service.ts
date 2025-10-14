import { getDb } from './firebase.js';
import { WhatsAppContact } from '../types/models.js';

const COLLECTION = 'whatsapp_contacts';

export async function listContacts(): Promise<WhatsAppContact[]> {
  const db = getDb();
  const snapshot = await db.collection(COLLECTION).orderBy('createdAt', 'desc').get();
  return snapshot.docs.map((doc) => ({ id: doc.id, ...(doc.data() as Omit<WhatsAppContact, 'id'>) }));
}

export async function addContact(id: string): Promise<WhatsAppContact> {
  const db = getDb();
  const now = Date.now();
  const doc = db.collection(COLLECTION).doc(id);
  await doc.set({ createdAt: now, updatedAt: now, active: true }, { merge: true });
  const data = await doc.get();
  return { id: data.id, ...(data.data() as Omit<WhatsAppContact, 'id'>) };
}

export async function removeContact(id: string): Promise<void> {
  const db = getDb();
  await db.collection(COLLECTION).doc(id).delete();
}

export async function setContactActive(id: string, active: boolean): Promise<void> {
  const db = getDb();
  await db.collection(COLLECTION).doc(id).set({ active, updatedAt: Date.now() }, { merge: true });
}
