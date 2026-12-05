const dotenv = require('dotenv');
const path = require('path');
const envFile = process.env.NODE_ENV ? `.env.${process.env.NODE_ENV}` : '.env';
dotenv.config({ path: path.resolve(__dirname, envFile) });
module.exports = {
    firstName: process.env.FIRST_NAME,
    lastName: process.env.LAST_NAME,
    group: process.env.GROUP,
    listNumber: process.env.LIST_NUMBER,
    mode: process.env.MODE || 'unknown'
};