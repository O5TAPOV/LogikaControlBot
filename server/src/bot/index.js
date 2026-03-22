const { Telegraf } = require('telegraf');
const config = require('../config');

const bot = new Telegraf(config.botToken);

bot.launch().then(() => console.log('🤖 Бот запущений'));

module.exports = bot;