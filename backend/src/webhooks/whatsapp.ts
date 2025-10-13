import { Router } from 'express';
import { config } from '../config';

export const whatsappWebhookRouter = Router();

// Verify endpoint for WhatsApp Cloud API webhook setup
whatsappWebhookRouter.get('/', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === config.whatsapp.verifyToken) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

// Receive events
whatsappWebhookRouter.post('/', (req, res) => {
  // For now we just acknowledge; you can extend to log statuses or replies
  res.sendStatus(200);
});
