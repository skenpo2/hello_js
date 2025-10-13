import { Router } from 'express';
import { z } from 'zod';
import { numbersRepo } from '../repositories/numbersRepo';

export const numbersRouter = Router();

numbersRouter.get('/', async (_req, res) => {
  const list = await numbersRepo.listNumbers();
  res.json(list);
});

numbersRouter.post('/', async (req, res) => {
  const schema = z.object({ phone: z.string().min(5), name: z.string().optional() });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const saved = await numbersRepo.addNumber(parsed.data.phone, parsed.data.name);
  res.status(201).json(saved);
});

numbersRouter.delete('/:phone', async (req, res) => {
  const phone = req.params.phone;
  if (!phone) return res.status(400).json({ error: 'phone is required' });
  await numbersRepo.removeNumber(phone);
  res.status(204).end();
});
