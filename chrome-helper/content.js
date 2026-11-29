(() => {
  const marker = 'dentalTabsHelper';
  document.documentElement.dataset[marker] = 'ready';
  document.addEventListener('dental-open-demo', () => {
    let data;
    try { data = JSON.parse(document.documentElement.dataset.dentalOpenDemo || '{}'); }
    catch { data = {}; }
    delete document.documentElement.dataset.dentalOpenDemo;
    const { name, city, address } = data;
    chrome.runtime.sendMessage({ type: 'open-demo', name, city, address }, result => {
      document.documentElement.dataset.dentalOpenResult = JSON.stringify({
        ok: Boolean(result?.ok), error: result?.error || chrome.runtime.lastError?.message || ''
      });
      document.dispatchEvent(new Event('dental-open-result'));
    });
  });
})();
