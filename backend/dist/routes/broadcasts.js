"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.broadcastsRouter = void 0;
const express_1 = require("express");
const zod_1 = require("zod");
const broadcastsRepo_1 = require("../repositories/broadcastsRepo");
const numbersRepo_1 = require("../repositories/numbersRepo");
const whatsapp_1 = require("../services/whatsapp");
exports.broadcastsRouter = (0, express_1.Router)();
exports.broadcastsRouter.get('/', async (_req, res) => {
    const list = await broadcastsRepo_1.broadcastsRepo.list();
    res.json(list);
});
exports.broadcastsRouter.post('/', async (req, res) => {
    const schema = zod_1.z.object({ content: zod_1.z.string().min(1) });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const broadcast = await broadcastsRepo_1.broadcastsRepo.create(parsed.data.content);
    const recipients = await numbersRepo_1.numbersRepo.listNumbers();
    let sent = 0;
    let failed = 0;
    for (const n of recipients) {
        const r = await (0, whatsapp_1.sendWhatsAppText)(n.phone, parsed.data.content);
        if (r.success)
            sent += 1;
        else
            failed += 1;
    }
    await broadcastsRepo_1.broadcastsRepo.updateCounts(broadcast.id, sent, failed);
    res.status(202).json({ id: broadcast.id, sent, failed, recipients: recipients.length });
});
