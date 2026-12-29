// Só abre a conexão com o Google após uma ação explícita.
(() => {
  const open = document.getElementById('opinion-open');
  const box = document.getElementById('opinion-dialog');
  const frame = document.getElementById('opinion-frame');
  const link = document.getElementById('opinion-link');
  const offline = document.getElementById('opinion-offline');
  const target = link.href + '?embedded=true';

  function load() {
    offline.hidden = navigator.onLine;
    if (navigator.onLine && !frame.hasAttribute('src')) frame.src = target;
    frame.hidden = !frame.hasAttribute('src');
  }

  open.addEventListener('click', () => {
    if (!box.showModal) {
      location.assign(link.href);
      return;
    }
    box.showModal();
    load();
    window.addEventListener('online', load);
    window.addEventListener('offline', load);
  });
  box.addEventListener('close', () => {
    window.removeEventListener('online', load);
    window.removeEventListener('offline', load);
    frame.removeAttribute('src');
    open.focus({preventScroll: true});
  });
  document.getElementById('opinion-close').addEventListener('click', () => box.close());
  open.hidden = false;
})();
