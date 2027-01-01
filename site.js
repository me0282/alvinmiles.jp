{
  const $ = id => document.getElementById(id), root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Language
  const setLang = l => { root.dataset.l = root.lang = l; $('lang').setAttribute('aria-label', l === 'ja' ? 'Show in English' : '日本語で表示'); };
  let saved = 'en'; try { saved = localStorage.getItem('lang') || 'en'; } catch {}
  setLang(saved); Flip.wire();
  $('lang').onclick = () => { const l = root.dataset.l === 'ja' ? 'en' : 'ja'; setLang(l); Flip.setPage(l); try { localStorage.setItem('lang', l); } catch {} };

  const src = (id, sizes) => `src="photos/${id}-s.jpg" srcset="photos/${id}-s.jpg 1100w, photos/${id}.jpg 2200w" sizes="${sizes}"`;

  // Hero: full-screen photographs that wipe across like a shutter curtain.
  $('slides').innerHTML = HERO.map((h, i) => `<img ${i ? src(h.id, '100vw').replace('src=', 'data-src=').replace('srcset=', 'data-srcset=') : src(h.id, '100vw')} alt="${h.alt}" style="--at:${h.at}"${i ? '' : ' class="now"'}>`).join('');
  const slides = [...$('slides').children]; let at = 0, timer;
  // The first photograph gets the whole connection; the others follow once the page is up.
  addEventListener('load', () => slides.forEach(s => { if (s.dataset.src) { s.srcset = s.dataset.srcset; s.src = s.dataset.src; } }));
  const turn = () => {
    slides.forEach(s => s.className = ''); slides[at].className = 'was';
    at = (at + 1) % slides.length; void slides[at].offsetWidth; slides[at].className = 'now';
  };
  const run = on => { clearInterval(timer); if (on) timer = setInterval(turn, 6000); const p = $('pause'); p.setAttribute('aria-pressed', !on); p.dataset.gear = on ? 'N' : 'D'; p.setAttribute('aria-label', on ? 'Neutral: pause the photographs' : 'Drive: play the photographs');
    p.innerHTML = on ? '<span lang="en">Neutral</span><span lang="ja">ニュートラル</span>' : '<span lang="en">Drive</span><span lang="ja">ドライブ</span>'; Flip.wire(p); };
  $('pause').onclick = () => run($('pause').getAttribute('aria-pressed') === 'true');
  $('frame').onclick = () => { turn(); if ($('pause').getAttribute('aria-pressed') === 'false') run(true); };
  run(!calm);
  // A finger drawn across: left is -1, right is 1, down is 0.
  const swipe = (el, done) => { let x, y, one;
    el.addEventListener('touchstart', e => { one = e.touches.length === 1 && (window.visualViewport?.scale || 1) < 1.05; ({ clientX: x, clientY: y } = e.touches[0]); }, { passive: true });
    el.addEventListener('touchend', e => { if (!one || e.touches.length) return; const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5) done(Math.sign(dx)); else if (dy > 90 && dy > Math.abs(dx) * 1.5) done(0); }, { passive: true }); };
  swipe($('hero'), d => d && $('frame').onclick());
  // On phones the menu steps aside while reading down and returns on the way up.
  { const bar = document.querySelector('body>header'); let last = scrollY, hold = 0;
    bar.addEventListener('click', () => { hold = Date.now() + 1500; });
    addEventListener('scroll', () => { const y = Math.max(0, scrollY); if (Math.abs(y - last) < 8) return; if (Date.now() < hold) { last = y; hold = Math.max(hold, Date.now() + 300); return; } bar.classList.toggle('away', y > last && y > 200); last = y; }, { passive: true }); }

  // Cars and people. Every photograph opens full screen.
  const names = w => w.en ? `<b><span lang="en">${w.en}</span><span lang="ja">${w.ja}</span></b>` : '';
  const LISTS = Object.values(OWNERS).flatMap(o => [o.portrait, ...o.shoot]);
  const all = [...CARS.flatMap(c => [c, ...(c.more || [])]), ...LISTS, ...PEOPLE, ...ALVIN, ...MOMENTS, ...AT_WORK, ...LITTLE_TOKYO, ...LONG_BEACH, ...STUDIO, ...TRACK_DAY, FIRST_PAGE, ...FRIENDS], box = $('box');
  const no = w => all.indexOf(w), ratio = w => w.size[0] / w.size[1];
  const figure = w => `<figure style="--r:${ratio(w)}"><button class="open" type="button" data-i="${no(w)}"${w.more ? ` data-shoot="${[w, ...w.more].map(no)}"` : ''}><img ${src(w.id, '(max-width:820px) 80vw, 1080px')} alt="${w.alt}" loading="lazy"></button>`;
  $('reel').innerHTML = CARS.map(w => figure(w) + `<figcaption>${names(w)}</figcaption></figure>`).join('');
  document.querySelectorAll('.garage').forEach(g => { const o = OWNERS[g.dataset.owner];
    g.innerHTML = figure(o.portrait) + '</figure><div class="reel" tabindex="0" role="region" aria-label="Photographs from the shoot">' + o.shoot.map(w => figure(w) + '</figure>').join('') + '</div>'; });
  $('wall').innerHTML = PEOPLE.map(w => `<button class="open ${w.span || ''}" type="button" data-i="${no(w)}"><img ${src(w.id, w.span ? '(max-width:820px) 80vw, 50vw' : '(max-width:820px) 50vw, 25vw')} alt="${w.alt}" loading="lazy"></button>`).join('');
  // Every reel steps with its own pair of buttons; the buttons go away when everything already fits.
  document.querySelectorAll('.reel').forEach(reel => {
    const bar = (reel.closest('.owner') || $('work').querySelector('.more')).querySelector('.arrows'), step = d => reel.scrollBy({ left: d * reel.clientWidth * .8, behavior: calm ? 'auto' : 'smooth' });
    bar.querySelector('.back').onclick = () => step(-1); bar.querySelector('.fwd').onclick = () => step(1);
    reel.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); step(d); } });
    new ResizeObserver(() => { bar.style.visibility = reel.scrollWidth > reel.clientWidth + 4 ? '' : 'hidden'; }).observe(reel);
  });

  const self = w => `<button class="open" type="button" data-i="${no(w)}"><img ${src(w.id, '(max-width:820px) 80vw, 42vw')} alt="${w.alt}" loading="lazy"></button>`;
  $('tall').innerHTML = self(ALVIN[0]); $('pair').innerHTML = self(ALVIN[1]) + self(ALVIN[2]); $('moments').innerHTML = MOMENTS.map(self).join('');
  const three = (id, list, from) => { $(id).innerHTML = list.map((w, i) => `<button class="open" type="button" data-i="${from + i}"><img ${src(w.id, '(max-width:820px) 80vw, 33vw')} alt="${w.alt}" loading="lazy"></button>`).join(''); };
  three('at-work', AT_WORK, no(AT_WORK[0]));
  // Rows of whole photographs: each row is as tall as its photographs need. Two in brackets stay side by side on phones.
  const shot = (w, sizes) => `<button class="open" type="button" style="--r:${w.size[0] / w.size[1]}" data-i="${all.indexOf(w)}"><img ${src(w.id, sizes)} alt="${w.alt}" loading="lazy"></button>`;
  const lanes = (list, rows) => `<div class="strip">${rows.map(row => `<div class="lane">${row.map(x => [x].flat().map(i => shot(list[i], '(max-width:820px) 80vw, 50vw'))).map((s, k) => s.length < 2 ? s[0] : `<div class="duo" style="--r:${row[k].reduce((t, i) => t + list[i].size[0] / list[i].size[1], 0)}">${s.join('')}</div>`).join('')}</div>`).join('')}</div>`;
  $('beach').innerHTML = shot(LONG_BEACH[0], '100vw') + lanes(LONG_BEACH, [[1, [2, 3]], [4, 5], [6, 7], [8, 9]]);
  $('dark').innerHTML = shot(STUDIO[0], '100vw') + lanes(STUDIO, [[1, 2], [3, 4], [5, 7], [8, 9], [10, 11], [12, 6]]);
  $('track').innerHTML = shot(TRACK_DAY[0], '100vw') + lanes(TRACK_DAY, [[1, [2, 3]], [4, [5, 6]], [7, 8]]);
  $('friends').innerHTML = shot(FRIENDS[0], '100vw') + lanes(FRIENDS, [[1, [2, 3]]]);
  $('little').innerHTML = lanes(LITTLE_TOKYO, [[[0, 1], 2], [3, 4]]);
  // Under every row that slides on a phone, a line shows how far along it is.
  document.querySelectorAll('.reel,.swipe .strip,#wall,#moments').forEach(row => {
    const g = document.createElement('div'); g.className = 'gauge'; g.innerHTML = '<i></i>'; row.after(g);
    const set = () => { const w = row.scrollWidth, c = row.clientWidth; g.hidden = w < c + 8; g.style.setProperty('--w', c / w); g.style.setProperty('--x', row.scrollLeft / c); };
    row.addEventListener('scroll', set, { passive: true }); new ResizeObserver(set).observe(row);
  });
  // The full-screen view stays inside one shoot: the car that was tapped, or the section it sits in.
  let ring = [], on = 0;
  const view = i => { on = (i + ring.length) % ring.length; const w = all[ring[on]]; const big = new Image(), small = `photos/${w.id}-s.jpg`;
    $('shot').src = small; big.onload = () => { if (all[ring[on]] === w) $('shot').src = big.src; }; big.src = `photos/${w.id}.jpg`; $('shot').alt = w.alt;
    [1, -1].forEach(d => { new Image().src = `photos/${all[ring[(on + d + ring.length) % ring.length]].id}-s.jpg`; }); $('cap').innerHTML = names(w); $('back').hidden = $('fwd').hidden = ring.length < 2; Flip.wire($('cap')); };
  document.addEventListener('click', e => { const b = e.target.closest('.open'); if (!b) return;
    ring = b.dataset.shoot ? b.dataset.shoot.split(',').map(Number) : [...b.closest('.garage,.reel,section').querySelectorAll('.open')].map(x => +x.dataset.i);
    view(ring.indexOf(+b.dataset.i)); box.showModal(); });
  $('close').onclick = () => box.close(); $('back').onclick = () => view(on - 1); $('fwd').onclick = () => view(on + 1);
  $('shot').onclick = () => box.close(); swipe(box, d => d ? ring.length > 1 && view(on - d) : box.close());
  box.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) view(on + d); });

  // Films play with sound on tap, one at a time, then return to their poster.
  const films = [...document.querySelectorAll('.screen')].map(el => {
    const $$ = s => el.querySelector(s), film = $$('video'), play = $$('.play'), line = $$('.time'), sound = $$('.sound'); let quiet;
    const at = p => { line.style.setProperty('--p', p); line.setAttribute('aria-valuenow', Math.round(p * 100)); };
    const idle = on => { play.hidden = !on; $$('.knobs').hidden = on; line.tabIndex = on && !film.currentTime ? -1 : 0; };
    const wake = () => { el.classList.remove('rest'); clearTimeout(quiet); quiet = setTimeout(() => el.classList.add('rest'), 2600); };
    const seek = p => { if (film.duration) { p = Math.max(0, Math.min(1, p)); film.currentTime = Math.min(p * film.duration, film.duration - .1); at(p); wake(); } };
    const label = () => { sound.innerHTML = film.muted ? '<span lang="en">Sound on</span><span lang="ja">音を出す</span>' : '<span lang="en">Sound off</span><span lang="ja">音を消す</span>'; Flip.wire(sound); };
    play.onclick = () => { films.forEach(f => f !== film && f.pause()); idle(false); wake(); line.focus({ preventScroll: true }); film.play().catch(() => idle(true)); };
    film.onclick = () => film.pause(); film.onplay = () => idle(false); film.onpause = () => idle(true);
    film.ontimeupdate = () => film.duration && at(film.currentTime / film.duration);
    film.onended = () => { film.load(); at(0); idle(true); };
    el.onpointermove = wake;
    const drag = e => { const r = line.getBoundingClientRect(); seek((e.clientY - r.top) / r.height); };
    line.onpointerdown = e => { if (!film.duration) return play.click(); line.setPointerCapture(e.pointerId); drag(e); };
    line.onpointermove = e => { if (line.hasPointerCapture(e.pointerId)) drag(e); };
    line.onkeydown = e => { const d = { ArrowDown: 5, ArrowRight: 5, ArrowUp: -5, ArrowLeft: -5 }[e.key];
      if (d) { e.preventDefault(); seek((film.currentTime + d) / film.duration); } else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); film.paused ? play.click() : film.pause(); } };
    sound.onclick = () => { film.muted = !film.muted; label(); }; label();
    $$('.full').onclick = () => { if (el.ownerDocument.fullscreenElement) document.exitFullscreen(); else if (film.requestFullscreen) film.requestFullscreen(); else film.webkitEnterFullscreen?.(); };
    return film;
  });

  // Calendar
  const pair = (en, ja) => `<span lang="en">${en}</span><span lang="ja">${ja}</span>`;
  const show = m => {
    const lead = new Date(YEAR, m, 1).getDay(), n = new Date(YEAR, m + 1, 0).getDate(), l = LINES[m % LINES.length];
    const cells = Array.from({ length: Math.ceil((lead + n) / 7) * 7 }, (_, i) => { const d = i - lead + 1, ok = d > 0 && d <= n; return `<i class="${ok ? (i % 7 ? '' : 's') : 'x'}">${ok ? d : ''}</i>`; });
    $('sheet').innerHTML = `<img class="pic" ${src(PAGES[m], '(max-width:820px) 100vw, 58vw')} alt=""><div class="grid"><header><h3 data-stay="ja">${pair(MONTHS_EN[m], MONTHS[m])}</h3><span>${YEAR}</span></header>
      <div class="days">${[...'日月火水木金土'].map((d, i) => `<b data-stay="ja">${pair(DAYS_EN[i], d)}</b>`).join('')}${cells.join('')}</div><p class="say"><span lang="ja">${l[0]}</span><span lang="en">${l[1]}</span></p></div>`;
    Flip.wire($('sheet'));
    [...$('months').children].forEach((b, i) => b.setAttribute('aria-pressed', i === m));
  };
  // Opens on a page from the first calendar; a tap on a month turns to the new one.
  const first = () => {
    $('sheet').innerHTML = `<button class="open" type="button" data-i="${all.indexOf(FIRST_PAGE)}"><img src="photos/${FIRST_PAGE.id}.jpg" width="${FIRST_PAGE.size[0]}" height="${FIRST_PAGE.size[1]}" alt="${FIRST_PAGE.alt}" loading="lazy"></button>`;
    [...$('months').children].forEach((b, i) => b.setAttribute('aria-pressed', i === 12));
  };
  $('months').innerHTML = MONTHS.map((m, i) => `<button type="button" data-stay="ja" aria-pressed="false">${pair(MONTHS_EN[i], m)}</button>`).join('') + `<button type="button" class="first" aria-pressed="true">${pair('The first one, 2019', '最初の一冊、2019年')}</button>`;
  $('months').onclick = e => { const i = [...$('months').children].indexOf(e.target.closest('button')); if (i > 11) first(); else if (i > -1) show(i); };
  first();
  // His quote lights up stroke by stroke, like the sign it came from.
  { const t = $('tube');
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      t.classList.add('off');
      new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { t.classList.add('on'); o.disconnect(); } }, { threshold: .35 }).observe(t);
    } }
  Flip.wire(); document.fonts.ready.then(Flip.greet);
}
