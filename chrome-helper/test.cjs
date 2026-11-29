const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

let handler, created;
const chrome = {
  runtime: { onMessage: { addListener(fn) { handler = fn; } }, lastError: null },
  windows: { create(options, callback) { created = options; callback({ id: 1 }); } }
};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'background.js'), 'utf8'), { chrome, URLSearchParams });
assert.equal(typeof handler, 'function');
let result;
const sender = { url: 'https://timofeyalekperov.github.io/dental-clinic-desk/' };
handler({ type: 'open-demo', name: 'Тест Дент', city: 'Казань', address: 'Демо, 1' }, sender, value => { result = value; });
assert.equal(result.ok, true);
assert.equal(created.type, 'normal');
assert.equal(created.url.length, 3);
assert(created.url[0].includes('/#/?clinicName='));
assert(created.url[1].includes('/#/booking?clinicName='));
assert(created.url[2].includes('/#/recording-crm?clinicName='));
assert(created.url.every(url => new URLSearchParams(url.split('?')[1]).get('clinicName') === 'Тест Дент'));
created = undefined;
handler({ type: 'open-demo', name: '', city: 'Казань' }, sender, value => { result = value; });
assert.equal(result.ok, false);
assert.equal(created, undefined);
handler({ type: 'open-demo', name: 'Тест', city: 'Казань' }, { url: 'https://example.com/' }, () => {});
assert.equal(created, undefined);
console.log('OK: новое окно, три маршрута, проверка данных и источника');
