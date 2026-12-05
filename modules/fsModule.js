const fs = require('fs/promises');
const path = require('path');
const IGNORE = ['node_modules', '.git', '.env', '.env.development', 
                '.env.production', '.env.domain', 'package.json', 
                'package-lock.json', '.gitignore', 'config.js'];
async function writeFile(filePath, data) {
    await fs.writeFile(filePath, data, 'utf-8');
}
async function readFile(filePath) {
    return await fs.readFile(filePath, 'utf-8');
}
async function overwriteFile(filePath, newData) {
    await fs.writeFile(filePath, newData, 'utf-8');
}
async function clearFile(filePath) {
    await fs.writeFile(filePath, '', 'utf-8');
}
async function removeNoiseFromFile(filePath) {
    let content = await readFile(filePath);
    content = content.replace(/\d/g, '').toLowerCase();
    await overwriteFile(filePath, content);
}
async function copyFile(src, dest) {
    await fs.copyFile(src, dest);
}
async function createDir(dirPath) {
    await fs.mkdir(dirPath, { recursive: true });
}
async function deleteDir(dirPath) {
    await fs.rm(dirPath, { recursive: true, force: true });
}
async function listAllProjectFiles(dirPath = process.cwd(), basePath = dirPath) {
    let results = [];
    const entries = await fs.readdir(dirPath, { withFileTypes: true });
    for (const entry of entries) {
        if (IGNORE.includes(entry.name)) continue;
        const fullPath = path.join(dirPath, entry.name);
        if (entry.isDirectory()) {
            results = results.concat(await listAllProjectFiles(fullPath, basePath));
        } else {
            results.push(path.relative(basePath, fullPath));
        }
    }
    return results;
}
async function cleanProject(dirPath = process.cwd()) {
    const entries = await fs.readdir(dirPath, { withFileTypes: true });
    for (const entry of entries) {
        if (IGNORE.includes(entry.name)) continue;
        await fs.rm(path.join(dirPath, entry.name), { recursive: true, force: true });
    }
}
module.exports = {
    writeFile, readFile, overwriteFile, clearFile,
    removeNoiseFromFile, copyFile, createDir, deleteDir,
    listAllProjectFiles, cleanProject
};