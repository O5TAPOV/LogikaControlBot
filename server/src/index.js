const { Server } = require('socket.io');
const http = require('http');
const dgram = require('dgram');

const config = require('./config');
const bot = require('./bot/index'); // Запускаємо ініціалізацію бота
const socketController = require('./socket/controller');
const setupCommands = require('./bot/commands');

const server = http.createServer();
const io = new Server(server, { cors: { origin: "*" } });

// Отримуємо сховище статусів з сокет-контролера
const pcStatuses = socketController(io);

// Передаємо боту доступ до статусів для команди /status
setupCommands(bot, io, pcStatuses);

// UDP Маяк
const udpServer = dgram.createSocket('udp4');
udpServer.on('listening', () => udpServer.setBroadcast(true));

setInterval(() => {
    const message = Buffer.from(`LOGIKA_SERVER_IP:${config.serverIp}`);
    udpServer.send(message, 0, message.length, config.beaconPort, '255.255.255.255');
}, 5000);

server.listen(config.socketPort, () => {
    console.log(`✅ Сервер сокетів запущено: ${config.socketPort}`);
});