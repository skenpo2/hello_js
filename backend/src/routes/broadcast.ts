import { Router } from 'express';
import { listContacts } from '../services/numbers.service.js';
import { sendWhatsAppText } from '../services/whatsapp.service.js';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const { text } = req.body as { text?: string };
    if (!text || text.trim() === '') return res.status(400).json({ error: 'text is required' });

    const contacts = await listContacts();
    const activeContacts = contacts.filter((c) => c.active);

    await Promise.all(
      activeContacts.map((c) =>
        sendWhatsAppText({ to: c.id, text }).catch((err) => ({ error: String(err) }))
      )
    );

    res.json({ ok: true, sent: activeContacts.length });
  } catch (err) {
    next(err);
  }
});

export default router;
