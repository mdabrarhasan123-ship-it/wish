(() => {
  const sheet = document.getElementById('sheet');
  const stage = document.getElementById('envStage');
  if (!sheet || !stage) return;

  const style = document.createElement('style');
  style.textContent =     '.sheet.rolled{display:block;min-height:68px;max-height:68px;padding:12px 28px;overflow:hidden;border-radius:48%/50%;opacity:1;transform:none;cursor:grab;touch-action:pan-y;box-shadow:0 18px 34px rgba(0,0,0,.35),inset 0 0 24px rgba(120,70,20,.24);transition:max-height 2.1s cubic-bezier(.2,.78,.2,1),padding 1.8s ease,border-radius 1.6s ease,box-shadow 1.2s ease}.sheet.unfolded{max-height:3200px;padding:clamp(45px,7vw,82px) clamp(26px,7vw,84px);border-radius:5px 14px 7px 12px}.pull-tab{display:none;position:absolute;z-index:5;top:8px;left:50%;transform:translateX(-50%);align-items:center;gap:8px;border:1px solid rgba(154,107,52,.5);border-radius:999px;padding:7px 15px;background:linear-gradient(180deg,#fff3d1,#d6b472);color:#6a3a27;box-shadow:0 5px 12px rgba(79,42,20,.25);font:600 .8rem \'Hind Siliguri\',system-ui,sans-serif;cursor:grab;touch-action:none;-webkit-tap-highlight-color:transparent}.pull-tab:active{cursor:grabbing}.pull-tab:before{content:\'⌄\';font-size:1.1rem}.sheet.rolled .pull-tab{display:inline-flex}.sheet.unfolded .pull-tab{display:none}@media(prefers-reduced-motion:reduce){.sheet.rolled,.sheet.unfolded{transition:none}}';
  document.head.appendChild(style);

  const tab = document.createElement('button');
  tab.className = 'pull-tab';
  tab.type = 'button';
  tab.textContent = 'নিচে টেনে চিঠি খোলো';
  tab.setAttribute('aria-label', 'Drag down or tap to unroll the letter');
  sheet.prepend(tab);

  let opened = false, dragging = false, startY = 0;
  function rollReady() {
    if (!opened && sheet.classList.contains('on')) {
      sheet.classList.remove('unfolded');
      sheet.classList.add('rolled');
      tab.hidden = false;
    }
  }
  new MutationObserver(rollReady).observe(sheet, { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(rollReady).observe(stage, { attributes: true, attributeFilter: ['style'] });
  rollReady();

  function unroll() {
    if (opened || !sheet.classList.contains('rolled')) return;
    opened = true;
    sheet.style.maxHeight = '';
    sheet.classList.remove('rolled');
    sheet.classList.add('unfolded');
  }
  tab.addEventListener('pointerdown', e => {
    if (opened) return;
    dragging = true; startY = e.clientY;
    tab.setPointerCapture(e.pointerId);
    sheet.style.transition = 'none';
  });
  tab.addEventListener('pointermove', e => {
    if (!dragging) return;
    const distance = Math.max(0, e.clientY - startY);
    sheet.style.maxHeight = Math.min(sheet.scrollHeight, 68 + distance * 4) + 'px';
  });
  function finish(e) {
    if (!dragging) return;
    dragging = false;
    const distance = Math.max(0, e.clientY - startY);
    sheet.style.transition = '';
    if (distance > 26) unroll(); else sheet.style.maxHeight = '';
  }
  tab.addEventListener('pointerup', finish);
  tab.addEventListener('pointercancel', finish);
  tab.addEventListener('click', unroll);
  tab.addEventListener('wheel', e => {
    if (e.deltaY > 0) { e.preventDefault(); unroll(); }
  }, { passive: false });
})();
