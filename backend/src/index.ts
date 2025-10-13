import express from 'express';
import cors from 'cors';
import { config } from './config';
import { logger } from './logger';
import { healthRouter } from './routes/health';
import { numbersRouter } from './routes/numbers';
import { broadcastsRouter } from './routes/broadcasts';
import { whatsappWebhookRouter } from './webhooks/whatsapp';
import { createBot } from './services/telegramBot';

const app = express();

app.use(cors({ origin: config.corsOrigin }));
app.use(express.json({ limit: '1mb' }));

app.use('/api', healthRouter);
app.use('/api/numbers', numbersRouter);
app.use('/api/broadcasts', broadcastsRouter);
app.use('/webhooks/whatsapp', whatsappWebhookRouter);

const bot = createBot();

const server = app.listen(config.port, () => {
  logger.info({ port: config.port }, 'Backend server started');
  if (bot) {
    bot.launch().then(() => logger.info('Telegram bot launched (polling)'));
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
