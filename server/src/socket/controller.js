module.exports = (io) => {
    // Тут ми будемо зберігати поточні статуси всіх ПК в пам'яті
    const pcStatuses = new Map();

    io.on('connection', (socket) => {
        console.log('🔗 Новий ноут підключився!');

        socket.on('pc_status', (data) => {
            pcStatuses.set(socket.id, {
                name: data.pcName,
                window: data.activeWindow,
                time: new Date().toLocaleTimeString()
            });
            console.log(`🖥 [${data.pcName}] вікно: ${data.activeWindow}`);
        });

        socket.on('disconnect', () => {
            pcStatuses.delete(socket.id);
            console.log('❌ Ноут відключився');
        });
    });

    return pcStatuses; // Повертаємо мапу статусів, щоб бот міг її читати
};