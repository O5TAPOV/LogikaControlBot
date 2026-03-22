require('dotenv').config(); // Завантажуємо змінні з .env (токени, паролі)
const { Telegraf } = require('telegraf'); // Бібліотека для ТГ-бота
const { Server } = require('socket.io'); // Бібліотека для зв'язку з ноутами
const dgram = require('dgram'); // Вбудований модуль Node.js для UDP (маяка)
const http = require('http'); // Для підняття сервера під сокети

// 1. НАЛАШТУВАННЯ ТЕЛЕГРАМ-БОТА
const bot = new Telegraf(process.env.BOT_TOKEN);

// 2. СТВОРЕННЯ HTTP ТА SOCKET.IO СЕРВЕРА
const server = http.createServer();
const io = new Server(server, {
    cors: { origin: "*" } // Дозволяємо підключення з будь-яких пристроїв
});

// 3. UDP МАЯК (Щоб ноути нас знайшли)
const udpServer = dgram.createSocket('udp4');
// Дозволяємо сокету відправляти повідомлення на адресу 255.255.255.255
udpServer.on('listening', () => {
    udpServer.setBroadcast(true);
});
const BEACON_PORT = 41234; // Порт, який будуть слухати учнівські ноути


function sendBeacon() {
    const message = Buffer.from(`LOGIKA_SERVER_IP:${process.env.MY_LOCAL_IP || '192.168.1.10'}`);
    
    // Відправляємо повідомлення на всю локальну мережу (Broadcast)
    udpServer.send(message, 0, message.length, BEACON_PORT, '255.255.255.255', (err) => {
        if (err) console.error("Помилка UDP маяка:", err);
    });
}

// Запускаємо "крик" кожні 5 секунд
setInterval(sendBeacon, 5000);

// 4. ЛОГІКА ТЕЛЕГРАМ-БОТА (Оновлена)
bot.start((ctx) => {
    if (ctx.from.id.toString() === process.env.ADMIN_ID) {
        // Рахуємо кількість активних підключень до Socket.io
        const onlineCount = io.engine.clientsCount; 
        
        ctx.reply(`👋 Вітаю, викладачу! Система моніторингу Logika готова.\n\nЗараз ноутів онлайн: ${onlineCount}`);
    } else {
        ctx.reply('🚫 Доступ заблоковано.');
    }
});

// 5. ЛОГІКА SOCKET.IO (Зв'язок з ноутами)
io.on('connection', (socket) => {
    console.log('🔗 Новий ноут підключився!');

    // Чекаємо на дані про процеси від Агента
    socket.on('pc_status', (data) => {
        console.log(`Статус від ${data.pcName}:`, data.activeWindow);
    });

    socket.on('disconnect', () => {
        console.log('❌ Ноут відключився');
    });
});

// ЗАПУСК СИСТЕМИ
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`✅ Сервер сокетів запущено на порту ${PORT}`);
    console.log(`📡 UDP Маяк активовано на порту ${BEACON_PORT}`);
});

bot.launch();