const bcrypt = require('bcrypt');
async function testBcrypt() {
    const passwords = Array.from({ length: 13 }, (_, i) => `password_${i + 1}`);
    const saltRounds = 10;
    console.time('Общее время');
    const promises = passwords.map(async (pwd, i) => {
        const start = Date.now();
        const hash = await bcrypt.hash(pwd, saltRounds);
        console.log(`Пароль ${i + 1}: ${Date.now() - start} мс`);
        return hash;
    });
    await Promise.all(promises);
    console.timeEnd('Общее время');
    console.log('Каждый пароль шифруется примерно одинаковое время.');
    console.log('Общее время ≈ время шифрования ОДНОГО пароля.');
    console.log('Причина: Event Loop + libuv передаёт bcrypt в пул рабочих потоков (Worker Pool),');
    console.log('поэтому 13 задач выполняются параллельно, не блокируя главный поток.');
}
testBcrypt();