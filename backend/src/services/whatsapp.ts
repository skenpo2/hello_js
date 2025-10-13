import axios from 'axios';
import { config } from '../config';
import { logger } from '../logger';

export interface WhatsAppSendResult {
  success: boolean;
  error?: unknown;
}

export async function sendWhatsAppText(toPhone: string, text: string): Promise<WhatsAppSendResult> {
  const url = `https://graph.facebook.com/${config.whatsapp.apiVersion}/${config.whatsapp.phoneNumberId}/messages`;
  try {
    const res = await axios.post(
      url,
      {
        messaging_product: 'whatsapp',
        to: toPhone.replace(/[^0-9+]/g, ''),
        type: 'text',
        text: { body: text },
      },
      { headers: { Authorization: `Bearer ${config.whatsapp.token}` } }
    );
    logger.debug({ waId: res.data?.messages?.[0]?.id }, 'WhatsApp message sent');
    return { success: true };
  } catch (err) {
    logger.error({ err }, 'Failed to send WhatsApp message');
    return { success: false, error: err };
  }
}
