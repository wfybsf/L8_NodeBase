const os = require('os');
const { mode } = require('../config');
function getOsInfo() {
    const interfaces = os.networkInterfaces();
    return {
        platform: os.platform(),
        freeMemory: `${(os.freemem() / (1024 ** 3)).toFixed(2)} GB`,
        homeDir: os.homedir(),
        hostname: os.hostname(),
        network: Object.keys(interfaces)
    };
}
function isFreeMemoryGreaterThan4GB() {
    return os.freemem() > 4 * 1024 * 1024 * 1024;
}
function getOsInfoIfAllowed() {
    if (mode === 'admin' || mode === 'user' || mode === 'development') {
        console.log('Информация об ОС:');
        console.table(getOsInfo());
        console.log(`Свободно > 4GB? ${isFreeMemoryGreaterThan4GB()}`);
    } else {
        console.log(`Режим: ${mode} - доступ запрещён`);
    }
}
module.exports = { getOsInfo, isFreeMemoryGreaterThan4GB, getOsInfoIfAllowed };