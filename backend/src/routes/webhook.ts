import { Router } from 'express';
import { getEnv } from '../config/env.js';

const router = Router();

// Verification endpoint for WhatsApp webhook setup
router.get('/', (req, res) => {
  const env = getEnv();
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === env.WHATSAPP_VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

// Receiver endpoint for WhatsApp webhook messages (optional for this MVP)
router.post('/', (req, res) => {
  // For now, just acknowledge
  res.sendStatus(200);
});

export default router;
