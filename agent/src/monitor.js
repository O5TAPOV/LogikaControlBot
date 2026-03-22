const si = require('systeminformation');

async function getActiveWindowTitle() {
    try {
        // В нових версіях бібліотеки назва функції може бути іншою
        // або вона повертає проміс, який ми чекаємо
        const data = await si.activeWindow();
        
        if (!data) return "Робочий стіл";

        // Повертаємо заголовок вікна, або назву процесу (owner), якщо заголовка немає
        return data.title || data.owner || data.name || "Невідоме вікно";
    } catch (e) {
        // Якщо si.activeWindow реально не існує в цій версії:
        console.error("❌ Помилка функції si.activeWindow:", e.message);
        return "Помилка монітора";
    }
}

module.exports = { getActiveWindowTitle };