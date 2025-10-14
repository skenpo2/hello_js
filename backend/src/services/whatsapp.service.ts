import axios from 'axios';
import { getEnv } from '../config/env.js';

export type WhatsAppTextMessage = {
  to: string; // E.164 number string without '+'
  text: string;
};

export async function sendWhatsAppText(message: WhatsAppTextMessage): Promise<void> {
  const env = getEnv();
  const url = `https://graph.facebook.com/${env.WHATSAPP_API_VERSION}/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`;

  const payload = {
    messaging_product: 'whatsapp',
    to: message.to,
    type: 'text',
    text: { body: message.text },
  } as const;

  await axios.post(url, payload, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.WHATSAPP_TOKEN}`,
    },
  });
}
