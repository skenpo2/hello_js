"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBot = createBot;
const telegraf_1 = require("telegraf");
const config_1 = require("../config");
const logger_1 = require("../logger");
const numbersRepo_1 = require("../repositories/numbersRepo");
const whatsapp_1 = require("./whatsapp");
function isAdmin(userId) {
    if (!userId)
        return false;
    if (config_1.config.telegram.adminUserIds.length === 0)
        return true; // if not configured, allow all (dev)
    return config_1.config.telegram.adminUserIds.includes(userId);
}
function createBot() {
    if (!config_1.config.telegram.token) {
        logger_1.logger.warn('TELEGRAM_BOT_TOKEN not set; Telegram bot disabled');
        return null;
    }
    const bot = new telegraf_1.Telegraf(config_1.config.telegram.token);
    bot.start((ctx) => ctx.reply('Valo AI Bot. Use /help for commands.'));
    bot.help((ctx) => ctx.reply([
        'Admin commands:',
        '/add <phone> [name] - Add WhatsApp number',
        '/remove <phone> - Remove number',
        '/list - List active numbers',
        '/broadcast <text> - Send WhatsApp broadcast',
    ].join('\n')));
    bot.command('add', async (ctx) => {
        if (!isAdmin(ctx.from?.id))
            return ctx.reply('Unauthorized');
        const parts = ctx.message.text.split(' ').slice(1);
        if (parts.length < 1)
            return ctx.reply('Usage: /add <phone> [name]');
        const phone = parts[0];
        const name = parts.slice(1).join(' ') || undefined;
        const saved = await numbersRepo_1.numbersRepo.addNumber(phone, name);
        return ctx.reply(`Added: ${saved.phone}${saved.name ? ' (' + saved.name + ')' : ''}`);
    });
    bot.command('remove', async (ctx) => {
        if (!isAdmin(ctx.from?.id))
            return ctx.reply('Unauthorized');
        const parts = ctx.message.text.split(' ').slice(1);
        if (parts.length < 1)
            return ctx.reply('Usage: /remove <phone>');
        const phone = parts[0];
        await numbersRepo_1.numbersRepo.removeNumber(phone);
        return ctx.reply(`Removed: ${phone}`);
    });
    bot.command('list', async (ctx) => {
        if (!isAdmin(ctx.from?.id))
            return ctx.reply('Unauthorized');
        const list = await numbersRepo_1.numbersRepo.listNumbers();
        if (list.length === 0)
            return ctx.reply('No active numbers');
        const text = list.map((n) => `${n.phone}${n.name ? ' (' + n.name + ')' : ''}`).join('\n');
        return ctx.reply(text);
    });
    bot.command('broadcast', async (ctx) => {
        if (!isAdmin(ctx.from?.id))
            return ctx.reply('Unauthorized');
        const text = ctx.message.text.split(' ').slice(1).join(' ');
        if (!text)
            return ctx.reply('Usage: /broadcast <text>');
        const numbers = await numbersRepo_1.numbersRepo.listNumbers();
        if (numbers.length === 0)
            return ctx.reply('No recipients');
        let sent = 0;
        for (const n of numbers) {
            const res = await (0, whatsapp_1.sendWhatsAppText)(n.phone, text);
            if (res.success)
                sent += 1;
        }
        return ctx.reply(`Broadcast sent to ${sent}/${numbers.length}`);
    });
    return bot;
}
