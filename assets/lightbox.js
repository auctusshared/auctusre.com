/* Full-screen photo viewer: click any gallery photo to enlarge it. */
{
  const css = `.lb{position:fixed;inset:0;z-index:100;background:rgba(12,18,11,.96);display:none;flex-direction:column}
.lb.on{display:flex}
.lb-track{flex:1;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.lb-track::-webkit-scrollbar{display:none}
.lb-track figure{flex:0 0 100%;scroll-snap-align:center;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:56px 12px 12px;min-width:0}
.lb-track img{max-width:100%;max-height:calc(100vh - 140px);object-fit:contain}
.lb-track figcaption{color:#cfd8ca;font:500 14px Montserrat,Arial,sans-serif;margin-top:10px;text-align:center}
.lb-bar{display:flex;align-items:center;justify-content:space-between;padding:10px 16px 18px;color:#cfd8ca;font:500 14px Montserrat,Arial,sans-serif}
.lb button{background:none;border:1px solid rgba(255,255,255,.35);color:#fff;width:48px;height:48px;font-size:20px;cursor:pointer}
.lb button:hover{border-color:#fff}
.lb .lb-x{position:absolute;top:10px;right:12px;border:0;font-size:32px}
.slides img,.lgal img{cursor:zoom-in}`;
  document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
  document.body.insertAdjacentHTML('beforeend', `<div class="lb" role="dialog" aria-modal="true" aria-label="Photo viewer"><button class="lb-x" aria-label="Close">×</button><div class="lb-track" tabindex="0"></div><div class="lb-bar"><button class="lb-p" aria-label="Previous photo">←</button><span class="lb-c"></span><button class="lb-n" aria-label="Next photo">→</button></div></div>`);
  const lb = document.querySelector('.lb'), track = lb.querySelector('.lb-track'), count = lb.querySelector('.lb-c');
  let n = 0, opener = null;
  const at = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
  const go = i => track.scrollTo({left: ((i + n) % n) * track.clientWidth, behavior: 'smooth'});
  const upd = () => { count.textContent = n > 1 ? `${at() + 1} of ${n}` : ''; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function show(imgs, start) {
    n = imgs.length;
    track.innerHTML = imgs.map(im => { const cap = im.parentElement.querySelector('.cap'); return `<figure><img src="${esc(im.currentSrc || im.src)}" alt="${esc(im.alt)}">${cap ? `<figcaption>${esc(cap.textContent)}</figcaption>` : ''}</figure>`; }).join('');
    opener = document.activeElement;
    const host = document.querySelector('dialog[open]');
    (host || document.body).appendChild(lb);
    lb.classList.add('on'); document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(() => { track.scrollTo({left: start * track.clientWidth, behavior: 'instant'}); upd(); track.focus(); });
  }
  function hide() { lb.classList.remove('on'); document.documentElement.style.overflow = ''; if (opener) opener.focus(); }
  document.addEventListener('click', e => {
    const img = e.target.closest('.slides img');
    if (!img || lb.contains(img)) return;
    const imgs = [...img.closest('.slides').querySelectorAll('img')];
    show(imgs, imgs.indexOf(img));
  });
  lb.querySelector('.lb-x').onclick = hide;
  lb.querySelector('.lb-p').onclick = () => go(at() - 1);
  lb.querySelector('.lb-n').onclick = () => go(at() + 1);
  track.addEventListener('scroll', upd, {passive: true});
  track.addEventListener('click', e => { if (e.target.tagName !== 'IMG') hide(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); hide(); }
    if (e.key === 'ArrowLeft') go(at() - 1);
    if (e.key === 'ArrowRight') go(at() + 1);
  }, true);
}
