(() => {
  const external = a => /^https?:$/.test(a.protocol) && a.origin !== location.origin;
  function sync(footer) {
    const menu = [...footer.querySelectorAll('details')].find(d => /^(?:More )?Games\b/i.test(d.querySelector('summary')?.textContent.trim()));
    if (!menu) return;
    const title = menu.querySelector('summary');
    const list = title.nextElementSibling;
    if (!list) return;
    if (!menu.hasAttribute('data-footer-scroll-live')) {
      menu.setAttribute('data-footer-scroll-live', '');
      menu.classList.add('footer-games-scroll-menu');
      menu.open = false;
      for (const n of title.childNodes) {
        if (n.nodeType === 3) n.nodeValue = n.nodeValue.replace(/^(?:More )?Games\b/i, 'More Games');
      }
      list.classList.add('footer-games-scroll-list');
      list.setAttribute('role', 'region');
      list.setAttribute('aria-label', 'More Games links');
      list.tabIndex = 0;
    }
    if (!list.querySelector('a[href="https://problematicsubjectsgame.com/"]')) {
      const link = document.createElement('a');
      link.href = 'https://problematicsubjectsgame.com/';
      link.textContent = 'Problematic Subjects (18+)';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      list.append(link);
    }
    const seen = new Set();
    for (const a of [...footer.querySelectorAll('a[href]')].filter(external)) {
      if (seen.has(a.href)) { a.remove(); continue; }
      seen.add(a.href);
      if (!list.contains(a)) list.append(a);
    }
    if (!seen.has('https://marvelillion.com/')) {
      const a = document.createElement('a');
      a.href = 'https://marvelillion.com/';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = 'Marvel Krillion';
      list.append(a);
    }
  }
  let frame;
  function refresh() { frame = 0; document.querySelectorAll('footer').forEach(sync); }
  function schedule() { if (!frame) frame = requestAnimationFrame(refresh); }
  function start() {
    schedule();
    new MutationObserver(records => {
      if (records.some(r => r.target.closest?.('footer') || [...r.addedNodes].some(n => n.matches?.('footer') || n.querySelector?.('footer')))) schedule();
    }).observe(document.body, {childList:true, subtree:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
;(() => {
  const additions = document.createElement('template');
  additions.innerHTML = "<a href=\"https://blackheadgames.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Blackhead Games</a><a href=\"https://puzzletorture.org/\" target=\"_blank\" rel=\"noopener noreferrer\">Block Puzzle Torture</a><a href=\"https://colormatching.games/\" target=\"_blank\" rel=\"noopener noreferrer\">Color Matching</a><a href=\"https://doomsdayquiz.games/\" target=\"_blank\" rel=\"noopener noreferrer\">Doomsday Quiz</a>";

  const apply = () => {
    for (const list of document.querySelectorAll('footer details.footer-games-scroll-menu .footer-games-scroll-list')) {
      for (const item of additions.content.children) {
        if (![...list.querySelectorAll('a')].some(a => a.href === item.href)) list.append(item.cloneNode(true));
      }
    }
  };
  apply();
  new MutationObserver(records => {
    if (records.some(r => r.target.closest?.('footer') || [...r.addedNodes].some(n => n.nodeType===1 && (n.matches('footer') || n.querySelector('footer'))))) apply();
  }).observe(document.body, {childList:true,subtree:true});
})();

;(() => {
  const additions = document.createElement('template');
  additions.innerHTML = "<a href=\"https://swingversegame.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Swingverse</a><a href=\"https://gymkrillion.online/\" target=\"_blank\" rel=\"noopener noreferrer\">Gym Krillion</a>";

  const apply = () => {
    for (const list of document.querySelectorAll('footer details.footer-games-scroll-menu .footer-games-scroll-list')) {
      for (const item of additions.content.children) {
        if (![...list.querySelectorAll('a')].some(a => a.href === item.href)) list.append(item.cloneNode(true));
      }
    }
  };
  apply();
  new MutationObserver(records => {
    if (records.some(r => r.target.closest?.('footer') || [...r.addedNodes].some(n => n.nodeType===1 && (n.matches('footer') || n.querySelector('footer'))))) apply();
  }).observe(document.body, {childList:true,subtree:true});
})();
