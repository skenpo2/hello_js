import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { getEnv } from './config/env.js';
import { logger } from './utils/logger.js';
import numbersRouter from './routes/numbers.js';
import broadcastRouter from './routes/broadcast.js';
import whatsappWebhookRouter from './routes/webhook.js';
import { startTelegramBot } from './telegram/bot.js';

const env = getEnv();

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'valo-ai-backend' });
});

app.use('/api/numbers', numbersRouter);
app.use('/api/broadcast', broadcastRouter);
app.use('/webhook/whatsapp', whatsappWebhookRouter);

const port = env.PORT;

app.listen(port, () => {
  logger.info(`Server listening on http://localhost:${port}`);
  startTelegramBot();
});
