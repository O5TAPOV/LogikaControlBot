require('dotenv').config();

module.exports = {
    botToken: process.env.BOT_TOKEN,
    adminId: process.env.ADMIN_ID,
    serverIp: process.env.MY_LOCAL_IP || '127.0.0.1',
    socketPort: 3000,
    beaconPort: 41234
};