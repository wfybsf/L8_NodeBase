const { mode } = require('./config');
const osModule = require('./os');
console.log(`Режим: ${mode.toUpperCase()}`);
osModule.getOsInfoIfAllowed();