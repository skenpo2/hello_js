"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.numbersRepo = void 0;
const firestore_1 = require("../services/firestore");
function sanitizePhone(input) {
    // Keep leading + and digits only
    const trimmed = input.trim();
    const plus = trimmed.startsWith('+') ? '+' : '';
    const digits = trimmed.replace(/[^0-9]/g, '');
    return plus + digits;
}
exports.numbersRepo = {
    sanitizePhone,
    async addNumber(phoneRaw, name) {
        const db = (0, firestore_1.getDb)();
        const phone = sanitizePhone(phoneRaw);
        const now = Date.now();
        const docRef = db.collection('numbers').doc(phone);
        await docRef.set({ phone, name: name?.trim() || undefined, active: true, createdAt: now, updatedAt: now }, { merge: true });
        const snap = await docRef.get();
        return snap.data();
    },
    async removeNumber(phoneRaw) {
        const db = (0, firestore_1.getDb)();
        const phone = sanitizePhone(phoneRaw);
        await db.collection('numbers').doc(phone).delete();
    },
    async listNumbers() {
        const db = (0, firestore_1.getDb)();
        const snap = await db.collection('numbers').where('active', '==', true).get();
        return snap.docs.map((d) => d.data());
    },
};
