const io = require('socket.io-client');
const os = require('os');
const { getActiveWindowTitle } = require('./monitor');
const config = require('../config.json');

const socket = io(`http://${config.serverIp}:3000`);

socket.on('connect', () => {
    console.log('🚀 Підключено до викладача!');
    
    // Кожні 5 секунд відправляємо реальне вікно
    setInterval(async () => {
        const title = await getActiveWindowTitle();
        socket.emit('pc_status', {
            pcName: os.hostname(),
            activeWindow: title
        });
    }, 5000);
});