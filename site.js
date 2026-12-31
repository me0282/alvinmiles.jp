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
  $('slides').innerHTML = HERO.map((h, i) => `<img ${src(h.id, '100vw')} alt="${h.alt}" style="--at:${h.at}"${i ? '' : ' class="now"'}>`).join('');
  const slides = [...$('slides').children]; let at = 0, timer;
  const turn = () => {
    slides.forEach(s => s.className = ''); slides[at].className = 'was';
    at = (at + 1) % slides.length; void slides[at].offsetWidth; slides[at].className = 'now';
  };
  const run = on => { clearInterval(timer); if (on) timer = setInterval(turn, 6000); const p = $('pause'); p.setAttribute('aria-pressed', !on); p.dataset.gear = on ? 'N' : 'D'; p.setAttribute('aria-label', on ? 'Neutral: pause the photographs' : 'Drive: play the photographs');
    p.innerHTML = on ? '<span lang="en">Neutral</span><span lang="ja">ニュートラル</span>' : '<span lang="en">Drive</span><span lang="ja">ドライブ</span>'; Flip.wire(p); };
  $('pause').onclick = () => run($('pause').getAttribute('aria-pressed') === 'true');
  $('frame').onclick = () => { turn(); if ($('pause').getAttribute('aria-pressed') === 'false') run(true); };
  run(!calm);

  // Cars and people. Every photograph opens full screen.
  const names = w => w.en ? `<b><span lang="en">${w.en}</span><span lang="ja">${w.ja}</span></b>` : '';
  $('reel').innerHTML = CARS.map((w, i) => `<figure style="--r:${w.size[0] / w.size[1]}"><button class="open" type="button" data-i="${i}"><img ${src(w.id, '(max-width:820px) 140vw, 1080px')} alt="${w.alt}" loading="lazy"></button>
    <figcaption>${names(w)}</figcaption></figure>`).join('');
  $('wall').innerHTML = PEOPLE.map((w, i) => `<button class="open ${w.span || ''}" type="button" data-i="${i + CARS.length}"><img ${src(w.id, w.span ? '(max-width:820px) 100vw, 50vw' : '(max-width:820px) 50vw, 25vw')} alt="${w.alt}" loading="lazy"></button>`).join('');
  const reel = $('reel'), step = d => reel.scrollBy({ left: d * reel.clientWidth * .8, behavior: calm ? 'auto' : 'smooth' });
  $('prev').onclick = () => step(-1); $('next').onclick = () => step(1);
  reel.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); step(d); } });

  const self = i => `<button class="open" type="button" data-i="${CARS.length + PEOPLE.length + i}"><img ${src(ALVIN[i].id, '(max-width:820px) 100vw, 42vw')} alt="${ALVIN[i].alt}" loading="lazy"></button>`;
  $('tall').innerHTML = self(0); $('pair').innerHTML = self(1) + self(2);
  const three = (id, list, from) => { $(id).innerHTML = list.map((w, i) => `<button class="open" type="button" data-i="${from + i}"><img ${src(w.id, '(max-width:820px) 100vw, 33vw')} alt="${w.alt}" loading="lazy"></button>`).join(''); };
  const all = [...CARS, ...PEOPLE, ...ALVIN, ...TOKYO, ...AT_WORK, ...SELFIES], box = $('box'); let on = 0;
  three('tokyo', TOKYO, all.indexOf(TOKYO[0])); three('at-work', AT_WORK, all.indexOf(AT_WORK[0])); three('selfies', SELFIES, all.indexOf(SELFIES[0]));
  const view = i => { on = (i + all.length) % all.length; const w = all[on]; $('shot').src = `photos/${w.id}.jpg`; $('shot').alt = w.alt; $('cap').innerHTML = names(w); Flip.wire($('cap')); };
  document.addEventListener('click', e => { const b = e.target.closest('.open'); if (b) { view(+b.dataset.i); box.showModal(); } });
  $('close').onclick = () => box.close(); $('back').onclick = () => view(on - 1); $('fwd').onclick = () => view(on + 1);
  $('shot').onclick = () => box.close();
  box.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) view(on + d); });

  // Films play with sound on tap, one at a time, then return to their poster.
  const films = [...document.querySelectorAll('.screen')].map(el => {
    const film = el.querySelector('video'), play = el.querySelector('.play'), idle = on => { play.hidden = !on; film.controls = !on; };
    play.onclick = () => { films.forEach(f => f.pause()); idle(false); film.focus({ preventScroll: true }); film.play().catch(() => idle(true)); };
    film.onended = () => { idle(true); film.load(); };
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
  $('months').innerHTML = MONTHS.map((m, i) => `<button type="button" data-stay="ja" aria-pressed="false">${pair(MONTHS_EN[i], m)}</button>`).join('');
  $('months').onclick = e => { const i = [...$('months').children].indexOf(e.target.closest('button')); if (i > -1) show(i); };
  show(0);
  Flip.wire(); document.fonts.ready.then(Flip.greet);
}
