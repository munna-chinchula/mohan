(() => {
 const cover = document.querySelector('.page-loading-cover');
 if (!cover) return;

 const pending = [...document.images].filter(img => {
  if (img.complete || img.loading !== 'eager') return false;
  const box = img.getBoundingClientRect();
  return box.width > 0 && box.height > 0 && box.bottom > 0 && box.top < innerHeight;
 });
 const fonts = document.fonts;
 if (!pending.length) {
  cover.remove();
  return;
 }

 let deadline;
 const ready = Promise.allSettled([...pending.map(img => img.decode()), fonts?.ready]);
 const timeout = new Promise(resolve => { deadline = setTimeout(resolve, 2400); });
 Promise.race([ready, timeout]).then(() => {
  clearTimeout(deadline);
  cover.classList.add('is-ready');
  setTimeout(() => cover.remove(), 360);
 });
})();
