import { Telegraf } from 'telegraf';
import { getEnv } from '../config/env.js';
import { addContact, listContacts, removeContact } from '../services/numbers.service.js';
import { sendWhatsAppText } from '../services/whatsapp.service.js';
import { logger } from '../utils/logger.js';

function isAdmin(userId: number): boolean {
  const adminsRaw = process.env.TELEGRAM_ADMIN_IDS || '';
  const adminIds = adminsRaw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => Number(s));
  return adminIds.includes(userId);
}

export function startTelegramBot() {
  const env = getEnv();
  if (!env.TELEGRAM_BOT_TOKEN) {
    logger.warn('TELEGRAM_BOT_TOKEN missing, Telegram bot not started');
    return;
  }
  const bot = new Telegraf(env.TELEGRAM_BOT_TOKEN);

  bot.start(async (ctx) => {
    if (!isAdmin(ctx.from.id)) {
      return ctx.reply('Unauthorized');
    }
    await ctx.reply('Valo AI Admin Bot. Commands: /add <number>, /remove <number>, /list, /broadcast <text>');
  });

  bot.command('add', async (ctx) => {
    if (!isAdmin(ctx.from.id)) return ctx.reply('Unauthorized');
    const parts = ctx.message.text.split(' ').slice(1);
    const id = parts[0];
    if (!id) return ctx.reply('Usage: /add 2348012345678');
    const contact = await addContact(id);
    await ctx.reply(`Added: ${contact.id}`);
  });

  bot.command('remove', async (ctx) => {
    if (!isAdmin(ctx.from.id)) return ctx.reply('Unauthorized');
    const parts = ctx.message.text.split(' ').slice(1);
    const id = parts[0];
    if (!id) return ctx.reply('Usage: /remove 2348012345678');
    await removeContact(id);
    await ctx.reply(`Removed: ${id}`);
  });

  bot.command('list', async (ctx) => {
    if (!isAdmin(ctx.from.id)) return ctx.reply('Unauthorized');
    const contacts = await listContacts();
    if (contacts.length === 0) return ctx.reply('No contacts');
    const lines = contacts.map((c) => `${c.id} - ${c.active ? 'active' : 'inactive'}`);
    await ctx.reply(lines.join('\n'));
  });

  bot.command('broadcast', async (ctx) => {
    if (!isAdmin(ctx.from.id)) return ctx.reply('Unauthorized');
    const text = ctx.message.text.replace(/^\/broadcast\s*/, '');
    if (!text || text.trim() === '') return ctx.reply('Usage: /broadcast <text>');

    const contacts = await listContacts();
    const activeContacts = contacts.filter((c) => c.active);
    await ctx.reply(`Broadcasting to ${activeContacts.length} contacts...`);

    const results = await Promise.all(
      activeContacts.map((c) => sendWhatsAppText({ to: c.id, text }).then(
        () => ({ id: c.id, ok: true }),
        (err) => ({ id: c.id, ok: false, error: String(err) })
      ))
    );

    const failed = results.filter((r) => !r.ok);
    if (failed.length > 0) {
      await ctx.reply(`Failed ${failed.length}:\n` + failed.map((f) => `${f.id}: ${f.error}`).join('\n'));
    } else {
      await ctx.reply('Broadcast complete');
    }
  });

  bot.launch().then(() => logger.info('Telegram bot started'));

  process.once('SIGINT', () => bot.stop('SIGINT'));
  process.once('SIGTERM', () => bot.stop('SIGTERM'));
}
