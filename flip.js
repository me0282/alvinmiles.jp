// Translation that turns letter by letter, like a station departure board.
// Any pair <span lang="en">…</span><span lang="ja">…</span> becomes a board.
// Mouse: turns on hover and back on leaving. Touch: turns on tap, counts down, turns back.
// data-stay="ja" on a parent keeps that text in Japanese whichever language the page is in.
const Flip = (() => {
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOLD = 2600, STEP = 55, TURNS = 4;
  const LATIN = 'ABCDEFGHKLMNOPRSTUVWYZｱｲｳｶｷｻｼﾂﾃﾅﾊﾎﾏﾘﾙ', KANA = 'アイウエオカキクケコサシスセソタチツテトナニハヒフホマミムメモヤヨラリルレロワン';
  const pick = s => s[Math.random() * s.length | 0], page = () => root.dataset.l || 'en';
  const other = l => l === 'ja' ? 'en' : 'ja', base = el => el.dataset.base || page();
  const text = (el, l) => el.querySelector(`:scope > [lang=${l}]`).textContent;

  // Wrap each language pair. Both languages share one grid cell, so nothing moves when the text turns.
  const wire = (scope = document) => scope.querySelectorAll('span[lang=en] + span[lang=ja]').forEach(ja => {
    if (ja.parentElement.classList.contains('fl')) return;
    const en = ja.previousElementSibling, el = document.createElement('span');
    el.className = 'fl'; en.before(el); el.append(en, ja);
    const stay = el.closest('[data-stay]'); if (stay) el.dataset.base = stay.dataset.stay;
    el.dataset.on = base(el);
  });

  const turn = (el, to) => {
    if (el.dataset.on === to) return;
    const from = [...text(el, el.dataset.on)], goal = text(el, to);
    el.dataset.on = to; cancelAnimationFrame(el.raf); el.querySelector(':scope > .board')?.remove(); el.classList.remove('turning');
    if (calm) return;
    const board = document.createElement('span'), cells = [], short = goal.length <= 26;
    board.className = short ? 'board tiles' : 'board'; board.lang = to; board.setAttribute('aria-hidden', 'true');
    for (const part of goal.split(/(\s+)/)) {
      if (!part.trim()) { board.append(part); continue; }
      const word = to === 'en' ? document.createElement('span') : board;
      if (word !== board) { word.className = 'word'; board.append(word); }
      for (const ch of part) { const c = document.createElement('i'); c.innerHTML = '<s></s>'; c.firstChild.textContent = ch; c.dataset.c = from[cells.length] || ''; word.append(c); cells.push({ c, ch, k: -1 }); }
    }
    el.append(board); el.classList.add('turning');
    const pool = to === 'en' ? LATIN : KANA, lag = Math.min(45, 480 / cells.length), t0 = performance.now();
    const tick = now => {
      let left = 0;
      cells.forEach((x, i) => {
        const k = Math.min(TURNS, Math.floor((now - t0 - i * lag) / STEP));
        if (k < TURNS) left++;
        if (k < 0 || k === x.k) return;
        x.k = k; x.c.dataset.c = k === TURNS ? x.ch : pick(pool);
        if (short) x.c.animate([{ transform: 'rotateX(-85deg)' }, { transform: 'none' }], { duration: STEP * 1.6, easing: 'ease-out' });
      });
      if (left || now - t0 < cells.length * lag + (TURNS + 2) * STEP) el.raf = requestAnimationFrame(tick);
      else { board.remove(); el.classList.remove('turning'); }
    };
    el.raf = requestAnimationFrame(tick);
  };

  // A host is what the finger or pointer is on: a whole link, button or marked group, or the words alone.
  const host = t => { const h = t.closest?.('[data-host]') || t.closest?.('a, button'); return h?.querySelector('.fl') ? h : t.closest?.('.fl') || null; };
  const boards = h => h.matches('.fl') ? [h] : [...h.querySelectorAll('.fl')];
  const show = h => boards(h).forEach(el => turn(el, other(base(el)))), rest = h => boards(h).forEach(el => turn(el, base(el)));

  const peek = h => {
    clearTimeout(h.timer); show(h);
    boards(h).forEach(el => { el.classList.remove('count'); void el.offsetWidth; el.classList.add('count'); });
    h.timer = setTimeout(() => { rest(h); boards(h).forEach(el => el.classList.remove('count')); }, HOLD);
  };

  let over = null, wait;
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const h = host(e.target); if (h === over) return;
    clearTimeout(wait); if (over) rest(over); over = h;
    if (h) wait = setTimeout(() => { clearTimeout(h.timer); boards(h).forEach(el => el.classList.remove('count')); show(h); }, 80);
  });
  root.addEventListener('pointerleave', () => { clearTimeout(wait); if (over) rest(over); over = null; });
  document.addEventListener('click', e => {
    if (e.pointerType === 'mouse' || !e.detail) return;
    const h = host(e.composedPath().find(n => n.matches?.('a, button, .fl')) || e.target); if (!h || h.id === 'lang') return;
    if (h.timer && boards(h).some(el => el.classList.contains('count'))) { clearTimeout(h.timer); rest(h); boards(h).forEach(el => el.classList.remove('count')); } else peek(h);
  });
  document.addEventListener('focusin', e => { const h = host(e.target); if (h && e.target.matches(':focus-visible')) show(h); });
  document.addEventListener('focusout', e => { const h = host(e.target); if (h && h !== over && !boards(h).some(el => el.classList.contains('count'))) rest(h); });

  // Switching the page language turns everything on screen and quietly swaps the rest.
  const setPage = l => document.querySelectorAll('.fl:not([data-base])').forEach(el => {
    const r = el.getBoundingClientRect(); r.width && r.bottom > 0 && r.top < innerHeight ? turn(el, l) : el.dataset.on = l;
  });

  // Phones have no hover, so headings turn once by themselves as they arrive on screen.
  const greet = () => {
    if (calm) return;
    const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { seen.unobserve(e.target); peek(e.target); } }), { rootMargin: '-20% 0px -20% 0px', threshold: 1 });
    if (matchMedia('(hover: none)').matches) document.querySelectorAll('h2 > .fl, .sign [data-host]').forEach(el => seen.observe(el));
    setTimeout(() => { const k = document.querySelector('.kana'); if (k && scrollY < innerHeight / 2) peek(k); }, 1400);
  };
  return { wire, setPage, greet };
})();
