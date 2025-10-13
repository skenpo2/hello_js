"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.broadcastsRepo = void 0;
const firestore_1 = require("../services/firestore");
exports.broadcastsRepo = {
    async create(content) {
        const db = (0, firestore_1.getDb)();
        const ref = db.collection('broadcasts').doc();
        const record = {
            id: ref.id,
            content,
            createdAt: Date.now(),
            sentCount: 0,
            failedCount: 0,
        };
        await ref.set(record);
        return record;
    },
    async updateCounts(id, sentDelta, failedDelta) {
        const db = (0, firestore_1.getDb)();
        const ref = db.collection('broadcasts').doc(id);
        await ref.set({ sentCount: sentDelta, failedCount: failedDelta }, { merge: true });
    },
    async list() {
        const db = (0, firestore_1.getDb)();
        const snap = await db.collection('broadcasts').orderBy('createdAt', 'desc').limit(100).get();
        return snap.docs.map((d) => d.data());
    },
};
