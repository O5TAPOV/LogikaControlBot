const si = require('systeminformation');

async function getActiveWindowTitle() {
    try {
        const data = await si.activeWindow();
        
        // Виведемо в консоль агента, що він реально отримує
        console.log("Debug data:", data); 

        if (!data || (!data.title && !data.description)) {
            return "Робочий стіл / Меню";
        }

        // Повертаємо заголовок вікна або опис програми (напр. "chrome.exe")
        return data.title || data.description || "Активне вікно без назви";
    } catch (e) {
        console.error("Помилка моніторингу:", e.message);
        return "Помилка доступу";
    }
}

module.exports = { getActiveWindowTitle };