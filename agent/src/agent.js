const io = require('socket.io-client'); // Клієнт для зв'язку з сервером
const dgram = require('dgram'); // Для прослуховування UDP маяка
const os = require('os'); // Щоб дізнатися ім'я комп'ютера
const path = require('path')
const fs = require('fs');

let config = { serverIp: '192.168.1.10' }; 
const configPath = path.join(__dirname, '../config.json');

// ДОДАЙ ЦЕЙ ЛОГ:
console.log("📂 Я шукаю конфіг тут:", configPath);

try {
    if (fs.existsSync(configPath)) {
        config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
        console.log("✅ Конфіг знайдено успішно!");
    } else {
        console.log("❌ Файлу за таким шляхом немає!");
    }
} catch (e) { 
    console.log("⚠️ Помилка читання файлу (можливо, кривий JSON):", e.message); 
}

console.log("🔍 Агент намагається підключитись до IP:", config.serverIp)

connectToServer(config.serverIp);

const BEACON_PORT = 41234; // Порт маяка (має збігатися з серверним)
const client = dgram.createSocket('udp4');

console.log('📡 Агент запущений. Слухаю ефір...');

// 1. СЛУХАЄМО МАЯК
client.on('message', (msg, rinfo) => {
    const message = msg.toString();
    
    // Перевіряємо, чи це наш маяк
    if (message.startsWith('LOGIKA_SERVER_IP:')) {
        const serverIp = message.split(':')[1];
        console.log(`✅ Знайшов сервер за адресою: ${serverIp}`);
        
        // Зупиняємо прослуховування маяка, бо ми вже знайшли IP
        client.close();
        
        // 2. ПІДКЛЮЧАЄМОСЯ ДО СЕРВЕРА
        connectToServer(serverIp);
    }
});

// Налаштовуємо UDP на прослуховування порту
client.bind(BEACON_PORT);

function connectToServer(ip) {
    const socket = io(`http://${ip}:3000`);

    socket.on('connect', () => {
        console.log('🚀 Успішно підключено до сервера сокетів!');
        
        // Відправляємо перші дані про себе
        socket.emit('pc_status', {
            pcName: os.hostname(),
            activeWindow: 'Очікування початку уроку'
        });
    });

    socket.on('disconnect', () => {
        console.log('❌ Зв’язок з сервером розірвано.');
    });
}