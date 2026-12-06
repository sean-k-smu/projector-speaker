// Author: Sean Kostlac. Paste into the Chrome DevTools Console (or save as a DevTools Snippet).
// Talking Trees PR-01 / PR-05 timer — run once after each page reload
(async () => {
  const img = document.querySelector('img[src*="/assets/"]:not([alt="Logo"])');
  if (img && !img.complete) await new Promise((r) => img.addEventListener('load', r, { once: true }));
  const nav = performance.getEntriesByType('navigation')[0];
  const photo = img && performance.getEntriesByName(img.currentSrc)[0];
  const pr01 = Math.round(Math.max(nav.loadEventEnd, photo ? photo.responseEnd : 0));
  console.log(`PR-01 page load: ${pr01} ms (${pr01 <= 5000 ? 'PASS' : 'FAIL'})`);
  const audio = document.querySelector('audio');
  if (!audio) return console.log('PR-05: no recording on this page (fallback shown)');
  let clicked;
  audio.addEventListener('play', () => { clicked = performance.now(); }, { once: true });
  audio.addEventListener('playing', () => {
    const pr05 = Math.round(performance.now() - clicked);
    console.log(`PR-05 play delay: ${pr05} ms (${pr05 <= 1500 ? 'PASS' : 'FAIL'})`);
  }, { once: true });
  console.log('Now click the play button on the page.');
})();
