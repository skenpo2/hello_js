"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendWhatsAppText = sendWhatsAppText;
const axios_1 = __importDefault(require("axios"));
const config_1 = require("../config");
const logger_1 = require("../logger");
async function sendWhatsAppText(toPhone, text) {
    const url = `https://graph.facebook.com/${config_1.config.whatsapp.apiVersion}/${config_1.config.whatsapp.phoneNumberId}/messages`;
    try {
        const res = await axios_1.default.post(url, {
            messaging_product: 'whatsapp',
            to: toPhone.replace(/[^0-9+]/g, ''),
            type: 'text',
            text: { body: text },
        }, { headers: { Authorization: `Bearer ${config_1.config.whatsapp.token}` } });
        logger_1.logger.debug({ waId: res.data?.messages?.[0]?.id }, 'WhatsApp message sent');
        return { success: true };
    }
    catch (err) {
        logger_1.logger.error({ err }, 'Failed to send WhatsApp message');
        return { success: false, error: err };
    }
}
