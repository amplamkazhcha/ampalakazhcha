// പരിപാടി പട്ടികയിൽ തൊട്ടാൽ: സ്ക്രോൾ ഇല്ലാതെ എല്ലാ ദിവസവും ഒരു പോപ്പ്-അപ്പിൽ
(() => {
  const css = document.createElement('style');
  css.textContent = `.pj-full{display:block;width:100%;font:inherit;font-weight:700;border:0;background:#ffdf9e;color:#8f2405;padding:9px;cursor:pointer}
#pj-pop{position:fixed;inset:0;z-index:1000;background:#1a0402e6;overflow:auto;padding:10px;overscroll-behavior:contain}
#pj-pop .pj{max-width:600px;margin:0 auto}
#pj-pop .pj-view{max-height:none!important;height:auto!important;overflow:visible!important}
#pj-pop .pj-day h4{margin:0;padding:10px;background:#b8300a;color:#ffe9a8;text-align:center}
#pj-pop .pj-close{position:sticky;top:0;z-index:1;display:block;margin:0 0 8px auto;font:inherit;border:1px solid #d6a63e;border-radius:20px;background:#fff;color:#b8300a;padding:8px 16px}`;
  document.head.append(css);

  function open(box) {
    const copy = box.cloneNode(true);
    const names = [...copy.querySelectorAll('.pj-tabs button')].map(b => [...b.childNodes].map(n => n.textContent).join(' · '));
    copy.querySelectorAll('.pj-tabs, .pj-full, h3, li[aria-hidden]').forEach(e => e.remove());
    copy.querySelectorAll('.pj-day').forEach((day, i) => {
      day.hidden = false;
      const h = document.createElement('h4');
      h.textContent = names[i] || '';
      day.prepend(h);
    });
    copy.querySelectorAll('ul').forEach(u => { u.classList.remove('pj-run'); u.style.animation = 'none'; });
    const pop = document.createElement('div'), close = document.createElement('button');
    pop.id = 'pj-pop';
    close.className = 'pj-close';
    close.textContent = '✕ അടയ്ക്കുക';
    pop.append(close, copy);
    const shut = () => { pop.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', key); };
    const key = e => { if (e.key === 'Escape') shut(); };
    close.onclick = shut;
    pop.onclick = e => { if (e.target === pop) shut(); };
    document.addEventListener('keydown', key);
    document.body.append(pop);
    document.body.style.overflow = 'hidden';
    close.focus();
  }

  const addButtons = () => document.querySelectorAll('.pj').forEach(box => {
    if (box.closest('#pj-pop') || box.querySelector('.pj-full')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pj-full';
    b.textContent = '⤢ മുഴുവൻ പരിപാടി കാണുക';
    box.querySelector('.pj-head').after(b);
  });
  document.addEventListener('click', e => {
    const hit = e.target.closest('.pj-full, .pj-view');
    if (hit && !hit.closest('#pj-pop')) open(hit.closest('.pj'));
  });
  new MutationObserver(addButtons).observe(document.body, {childList: true, subtree: true});
  addButtons();
})();
