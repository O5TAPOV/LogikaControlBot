const si = require('systeminformation');

async function getActiveWindowTitle() {
    try {
        const data = await si.activeWindow();
        return data.title || "Робочий стіл";
    } catch (e) {
        return "Невідоме вікно";
    }
}

module.exports = { getActiveWindowTitle };