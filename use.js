const path = require('path');
const { loadData } = require('./modules/fetchModule');
const { sortStringsIgnoringSpaces } = require('./modules/sortModule');
const fsModule = require('./modules/fsModule');
async function main() {
    const { data: users, error } = await loadData('https://jsonplaceholder.typicode.com/users');
    if (error) { console.error(error.message); return; }
    const sortedNames = sortStringsIgnoringSpaces(users.map(u => u.name));
    const emails = users.map(u => u.email);
    const usersDir = path.join(__dirname, 'users');
    await fsModule.createDir(usersDir);
    await fsModule.writeFile(path.join(usersDir, 'names.txt'), sortedNames.join('\n'));
    await fsModule.writeFile(path.join(usersDir, 'emails.txt'), emails.join('\n'));
}
main().catch(console.error);