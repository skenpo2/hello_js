"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.numbersRouter = void 0;
const express_1 = require("express");
const zod_1 = require("zod");
const numbersRepo_1 = require("../repositories/numbersRepo");
exports.numbersRouter = (0, express_1.Router)();
exports.numbersRouter.get('/', async (_req, res) => {
    const list = await numbersRepo_1.numbersRepo.listNumbers();
    res.json(list);
});
exports.numbersRouter.post('/', async (req, res) => {
    const schema = zod_1.z.object({ phone: zod_1.z.string().min(5), name: zod_1.z.string().optional() });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const saved = await numbersRepo_1.numbersRepo.addNumber(parsed.data.phone, parsed.data.name);
    res.status(201).json(saved);
});
exports.numbersRouter.delete('/:phone', async (req, res) => {
    const phone = req.params.phone;
    if (!phone)
        return res.status(400).json({ error: 'phone is required' });
    await numbersRepo_1.numbersRepo.removeNumber(phone);
    res.status(204).end();
});
