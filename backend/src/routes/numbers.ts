import { Router } from 'express';
import { addContact, listContacts, removeContact, setContactActive } from '../services/numbers.service.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const contacts = await listContacts();
    res.json({ contacts });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { id } = req.body as { id?: string };
    if (!id) return res.status(400).json({ error: 'id is required (E.164 without plus)' });
    const contact = await addContact(id);
    res.status(201).json({ contact });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    await removeContact(id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

router.patch('/:id/active', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { active } = req.body as { active?: boolean };
    if (typeof active !== 'boolean') return res.status(400).json({ error: 'active boolean required' });
    await setContactActive(id, active);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default router;
