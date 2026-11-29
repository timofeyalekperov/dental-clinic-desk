chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (sender.url !== 'https://timofeyalekperov.github.io/dental-clinic-desk/' || message?.type !== 'open-demo') return;
  const name = String(message.name || '').trim();
  const city = String(message.city || '').trim();
  const address = String(message.address || '').trim();
  if (!name || name.length > 120 || !city || city.length > 100 || address.length > 250) {
    reply({ ok: false, error: 'Проверьте название, город и адрес.' });
    return;
  }
  const query = new URLSearchParams({ clinicName: name, city, address });
  const base = 'https://timofeyalekperov.github.io/dental-clinic-desk/demo/#';
  const urls = ['/', '/booking', '/recording-crm'].map(route => `${base}${route}?${query}`);
  chrome.windows.create({ url: urls, type: 'normal', focused: true }, window => {
    reply(chrome.runtime.lastError ? { ok: false, error: chrome.runtime.lastError.message } : { ok: Boolean(window) });
  });
  return true;
});
