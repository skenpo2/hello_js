"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.whatsappWebhookRouter = void 0;
const express_1 = require("express");
const config_1 = require("../config");
exports.whatsappWebhookRouter = (0, express_1.Router)();
// Verify endpoint for WhatsApp Cloud API webhook setup
exports.whatsappWebhookRouter.get('/', (req, res) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];
    if (mode === 'subscribe' && token === config_1.config.whatsapp.verifyToken) {
        return res.status(200).send(challenge);
    }
    return res.sendStatus(403);
});
// Receive events
exports.whatsappWebhookRouter.post('/', (req, res) => {
    // For now we just acknowledge; you can extend to log statuses or replies
    res.sendStatus(200);
});
