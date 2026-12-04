(() => {
 const previous = document.referrer && new URL(document.referrer);
 if (!previous || previous.origin !== location.origin || previous.pathname === location.pathname) return;

 const pending = [...document.images].filter(img => {
  if (img.complete || img.loading !== 'eager') return false;
  const box = img.getBoundingClientRect();
  return box.width > 0 && box.height > 0 && box.bottom > 0 && box.top < innerHeight;
 });
 const fonts = document.fonts;
 if (!pending.length && fonts?.status !== 'loading') return;

 const cover = document.createElement('div');
 cover.className = 'page-loading-cover';
 cover.setAttribute('role', 'status');
 cover.textContent = 'Loading page…';
 document.body.append(cover);

 let deadline;
 const ready = Promise.allSettled([...pending.map(img => img.decode()), fonts?.ready]);
 const timeout = new Promise(resolve => { deadline = setTimeout(resolve, 1000); });
 Promise.race([ready, timeout]).then(() => {
  clearTimeout(deadline);
  cover.classList.add('is-ready');
  setTimeout(() => cover.remove(), 220);
 });
})();
