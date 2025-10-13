"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const config_1 = require("./config");
const logger_1 = require("./logger");
const health_1 = require("./routes/health");
const numbers_1 = require("./routes/numbers");
const broadcasts_1 = require("./routes/broadcasts");
const whatsapp_1 = require("./webhooks/whatsapp");
const telegramBot_1 = require("./services/telegramBot");
const app = (0, express_1.default)();
app.use((0, cors_1.default)({ origin: config_1.config.corsOrigin }));
app.use(express_1.default.json({ limit: '1mb' }));
app.use('/api', health_1.healthRouter);
app.use('/api/numbers', numbers_1.numbersRouter);
app.use('/api/broadcasts', broadcasts_1.broadcastsRouter);
app.use('/webhooks/whatsapp', whatsapp_1.whatsappWebhookRouter);
const bot = (0, telegramBot_1.createBot)();
const server = app.listen(config_1.config.port, () => {
    logger_1.logger.info({ port: config_1.config.port }, 'Backend server started');
    if (bot) {
        bot.launch().then(() => logger_1.logger.info('Telegram bot launched (polling)'));
    }
});
process.on('SIGINT', () => {
    bot?.stop('SIGINT');
    server.close(() => process.exit(0));
});
process.on('SIGTERM', () => {
    bot?.stop('SIGTERM');
    server.close(() => process.exit(0));
});
