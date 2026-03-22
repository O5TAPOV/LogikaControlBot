const config = require('../config');

module.exports = (bot, io, pcStatuses) => {
    bot.start((ctx) => {
        if (ctx.from.id.toString() !== config.adminId) {
            return ctx.reply('🚫 Доступ заблоковано.');
        }
        ctx.reply('👋 Вітаю, викладачу! Система моніторингу Logika готова.\n\nВикористовуй /status для перевірки.');
    });

    bot.command('status', (ctx) => {
        if (ctx.from.id.toString() !== config.adminId) return;

        if (pcStatuses.size === 0) {
            return ctx.reply('📭 Жодного ноута не підключено.');
        }

        let message = '📊 **Статус учнів:**\n\n';
        pcStatuses.forEach((data) => {
            message += `🖥 **${data.name}**\n└ 🗄 Вікно: ${data.window}\n└ 🕒 Час: ${data.time}\n\n`;
        });

        ctx.replyWithMarkdown(message);
    });
};