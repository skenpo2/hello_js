import { Router } from 'express';
import { z } from 'zod';
import { broadcastsRepo } from '../repositories/broadcastsRepo';
import { numbersRepo } from '../repositories/numbersRepo';
import { sendWhatsAppText } from '../services/whatsapp';

export const broadcastsRouter = Router();

broadcastsRouter.get('/', async (_req, res) => {
  const list = await broadcastsRepo.list();
  res.json(list);
});

broadcastsRouter.post('/', async (req, res) => {
  const schema = z.object({ content: z.string().min(1) });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

  const broadcast = await broadcastsRepo.create(parsed.data.content);
  const recipients = await numbersRepo.listNumbers();

  let sent = 0;
  let failed = 0;
  for (const n of recipients) {
    const r = await sendWhatsAppText(n.phone, parsed.data.content);
    if (r.success) sent += 1;
    else failed += 1;
  }
  await broadcastsRepo.updateCounts(broadcast.id, sent, failed);

  res.status(202).json({ id: broadcast.id, sent, failed, recipients: recipients.length });
});
