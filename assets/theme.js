/* SYNC Daily shared dark/light toggle. Link with defer from every page. */
(function () {
  try {
    var saved = localStorage.getItem('sync-theme');
    if (saved) document.documentElement.dataset.theme = saved;
  } catch (e) {}
  function label() {
    var btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = document.documentElement.dataset.theme === 'dark' ? '☀ Light' : '☾ Dark';
  }
  window.toggleTheme = function () {
    var d = document.documentElement;
    d.dataset.theme = d.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('sync-theme', d.dataset.theme); } catch (e) {}
    label();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', label);
  else label();
})();
