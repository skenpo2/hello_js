import { Telegraf } from 'telegraf';
import { config } from '../config';
import { logger } from '../logger';
import { numbersRepo } from '../repositories/numbersRepo';
import { sendWhatsAppText } from './whatsapp';

function isAdmin(userId?: number): boolean {
  if (!userId) return false;
  if (config.telegram.adminUserIds.length === 0) return true; // if not configured, allow all (dev)
  return config.telegram.adminUserIds.includes(userId);
}

export function createBot(): Telegraf | null {
  if (!config.telegram.token) {
    logger.warn('TELEGRAM_BOT_TOKEN not set; Telegram bot disabled');
    return null;
  }
  const bot = new Telegraf(config.telegram.token);

  bot.start((ctx) => ctx.reply('Valo AI Bot. Use /help for commands.'));

  bot.help((ctx) =>
    ctx.reply(
      [
        'Admin commands:',
        '/add <phone> [name] - Add WhatsApp number',
        '/remove <phone> - Remove number',
        '/list - List active numbers',
        '/broadcast <text> - Send WhatsApp broadcast',
      ].join('\n')
    )
  );

  bot.command('add', async (ctx) => {
    if (!isAdmin(ctx.from?.id)) return ctx.reply('Unauthorized');
    const parts = (ctx.message as any).text.split(' ').slice(1);
    if (parts.length < 1) return ctx.reply('Usage: /add <phone> [name]');
    const phone = parts[0];
    const name = parts.slice(1).join(' ') || undefined;
    const saved = await numbersRepo.addNumber(phone, name);
    return ctx.reply(`Added: ${saved.phone}${saved.name ? ' (' + saved.name + ')' : ''}`);
  });

  bot.command('remove', async (ctx) => {
    if (!isAdmin(ctx.from?.id)) return ctx.reply('Unauthorized');
    const parts = (ctx.message as any).text.split(' ').slice(1);
    if (parts.length < 1) return ctx.reply('Usage: /remove <phone>');
    const phone = parts[0];
    await numbersRepo.removeNumber(phone);
    return ctx.reply(`Removed: ${phone}`);
  });

  bot.command('list', async (ctx) => {
    if (!isAdmin(ctx.from?.id)) return ctx.reply('Unauthorized');
    const list = await numbersRepo.listNumbers();
    if (list.length === 0) return ctx.reply('No active numbers');
    const text = list.map((n) => `${n.phone}${n.name ? ' (' + n.name + ')' : ''}`).join('\n');
    return ctx.reply(text);
  });

  bot.command('broadcast', async (ctx) => {
    if (!isAdmin(ctx.from?.id)) return ctx.reply('Unauthorized');
    const text = (ctx.message as any).text.split(' ').slice(1).join(' ');
    if (!text) return ctx.reply('Usage: /broadcast <text>');
    const numbers = await numbersRepo.listNumbers();
    if (numbers.length === 0) return ctx.reply('No recipients');

    let sent = 0;
    for (const n of numbers) {
      const res = await sendWhatsAppText(n.phone, text);
      if (res.success) sent += 1;
    }
    return ctx.reply(`Broadcast sent to ${sent}/${numbers.length}`);
  });

  return bot;
}
