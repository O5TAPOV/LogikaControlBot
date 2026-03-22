const activeWin = require('active-win');

async function getActiveWindowTitle() {
    try {
        const result = await activeWin();
        if (!result) return "Робочий стіл";
        
        return `${result.owner.name} — ${result.title}`;
    } catch (e) {
        return "Невідоме вікно";
    }
}

module.exports = { getActiveWindowTitle };