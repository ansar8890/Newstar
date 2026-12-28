{
  const D = window.DETAILS, DRAW = window.DRAW;
  const $ = id => document.getElementById(id), all = s => [...document.querySelectorAll(s)];
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const need = t => el('span', 'Needed: ' + t, 'need');
  const img = (src, alt, eager) => { const i = el('img'); if (!eager) i.loading = 'lazy'; i.decoding = 'async'; i.alt = alt; i.src = src; return i; };

  /* Photos, or a labelled drawing where one is missing */
  function fill(box, src, alt, key, want, eager) {
    box.replaceChildren();
    if (src) {
      const example = /(^|\/)example-/.test(src);
      box.append(img(src, example ? alt.replace(/^(.*?)( by| from)? New Star.*$/, 'Example design: $1') : alt, eager));
      if (example) box.append(el('span', 'Example design', 'eg'));
      return;
    }
    box.innerHTML = DRAW[key];
    if (D.draft && want) box.append(need('photo of ' + want));
  }
  $('note').hidden = !D.draft;
  for (const b of all('[data-pic]')) {
    const k = b.dataset.pic, small = b.closest('.cards');
    fill(b, D.photos[k], b.dataset.alt, k, small ? b.dataset.want.replace(/^one (finished )?/, '') : b.dataset.want, k === 'hero');
  }
  if (!D.photos.hero) for (const [name, key, x, y] of [['Solar frame', 'solar', 51, 8], ['Balcony railing', 'railing', 50.5, 34], ['Car porch', 'porch', 20, 54], ['Staircase', 'stairs', 91, 59], ['Gate', 'gate', 57, 88]]) {
    const a = el('a', name, 'tag'); a.href = '#quote'; a.dataset.pick = key; a.style.left = x + '%'; a.style.top = y + '%';
    a.setAttribute('aria-label', name + ': get a quote'); $('hero').append(a);
  }
  if (D.photos.logo) for (const a of all('[data-logo]')) a.replaceChildren(img(D.photos.logo, 'New Star Metal Fabrications', true));

  /* Details that are filled in, marked as needed, or hidden */
  for (const e of all('[data-need]')) {
    const v = D[e.dataset.need];
    if (v) e.textContent = v; else if (D.draft) e.replaceChildren(need(e.dataset.label)); else e.closest('[data-row]').hidden = true;
  }
  for (const [k, n] of [['instagram', 'Instagram'], ['facebook', 'Facebook']]) {
    if (D[k]) { const a = el('a', n); a.href = D[k]; a.target = '_blank'; a.rel = 'noopener'; a.style.marginRight = '20px'; $('social').append(a); }
  }
  if (D.draft && !D.instagram && !D.facebook) $('social').append(need('Instagram and Facebook links'));
  if (D.mapEmbed) { const f = el('iframe'); f.src = D.mapEmbed; f.loading = 'lazy'; f.title = 'Map to New Star Metal Fabrications'; $('map').append(f); $('map').hidden = false; }

  /* Our work */
  const groups = ['Home renovation', 'New house', 'Shops and buildings'];
  const work = D.work.length ? D.work : D.draft ? [
    { group: 'New house', type: 'Main gate', key: 'gate' }, { group: 'Home renovation', type: 'Staircase', key: 'stairs' },
    { group: 'Shops and buildings', type: 'Rolling shutter', key: 'shutter' }, { group: 'New house', type: 'Car porch', key: 'porch' },
    { group: 'Home renovation', type: 'Balcony railing', key: 'railing' }, { group: 'Shops and buildings', type: 'Truss roof', key: 'roof' }] : [];
  if (!work.length && !D.beforeAfter) { $('work').hidden = true; all('[data-worklink]').forEach(a => a.hidden = true); }
  if (!work.length) $('filters').hidden = true;
  const altOf = w => [w.type, w.place].filter(Boolean).join(' in ');
  function show(group) {
    all('#filters button').forEach(b => b.setAttribute('aria-pressed', b.textContent === group));
    $('shots').replaceChildren(...work.filter(w => group === 'All' || w.group === group).map(w => {
      const b = el('button'); b.type = 'button';
      const pic = el('span', '', 'pic'); pic.style.display = 'block';
      fill(pic, w.photo, altOf(w), w.key, 'a finished ' + w.type.toLowerCase());
      const cap = el('span', w.type, 'cap'); cap.append(el('small', [w.group, w.place].filter(Boolean).join(', ')));
      b.append(pic, cap); b.onclick = () => open(w); return b;
    }));
  }
  function open(w) {
    fill($('bigpic'), w.photo, altOf(w), w.key, 'a finished ' + w.type.toLowerCase());
    $('bigdl').replaceChildren(...[['Type of work', w.type], ['Place', w.place], ['Material', w.material]].filter(x => x[1] || D.draft).map(([k, v]) => {
      const d = el('div'), dd = el('dd', v); if (!v) dd.append(need(k.toLowerCase())); d.append(el('dt', k), dd); return d;
    }));
    $('big').showModal();
  }
  $('filters').append(...['All', ...groups].map(g => { const b = el('button', g); b.type = 'button'; b.onclick = () => show(g); return b; }));
  show('All');
  $('close').onclick = () => $('big').close();
  $('big').onclick = e => { if (e.target === $('big')) $('big').close(); };

  if (D.beforeAfter) {
    const { before, after, caption } = D.beforeAfter, pic = el('div', '', 'pic'), s = el('input'), ends = el('div', '', 'ends');
    pic.append(img(before, 'Before: ' + caption), img(after, 'After: ' + caption), el('i'));
    s.type = 'range'; s.min = 0; s.max = 100; s.value = 50; s.setAttribute('aria-label', 'Slide to compare before and after');
    s.oninput = () => pic.style.setProperty('--x', s.value + '%');
    ends.append(el('span', 'Before'), el('span', 'After'));
    $('ba').append(el('h3', caption), pic, ends, s); $('ba').hidden = false;
  }
  if (D.reviews.length) {
    $('reviews').hidden = false;
    $('revs').append(...D.reviews.map(r => { const q = el('blockquote'); q.append(el('p', r.text), el('footer', [r.name, r.place].filter(Boolean).join(', '))); return q; }));
  }

  /* Designs: tap a service picture to see them one by one */
  const V = $('view'), slides = $('v-slides');
  let list = [], at = 0, service = '';
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  function say() { $('v-name').textContent = list[at].name; $('v-count').textContent = `${at + 1} of ${list.length}`; }
  function go(i, jump) {
    at = (i + list.length) % list.length; say();
    slides.scrollTo({ left: at * slides.clientWidth, behavior: jump || calm.matches ? 'instant' : 'smooth' });
  }
  function view(key, title) {
    list = D.designs[key]; service = key;
    $('v-title').textContent = title + ' designs';
    slides.replaceChildren(...list.map((d, i) => { const s = el('div', '', 'pic'); fill(s, d.photo, d.name + ' from New Star', key, '', i < 2); s.onclick = () => go(at + 1); return s; }));
    V.showModal(); go(0, true); $('v-next').focus({ preventScroll: true });
  }
  const ONE = { stairs: 'Staircase', railing: 'Railing', gate: 'Gate', roof: 'Truss roof', porch: 'Car porch', shutter: 'Rolling shutter', solar: 'Solar frame', custom: 'Custom work' };
  for (const [key, ds] of Object.entries(D.designs || {})) {
    const box = document.querySelector(`.cards [data-pic="${key}"]`); if (!box || !ds.length) continue;
    const title = ONE[key], b = el('button', '', 'open');
    b.type = 'button'; b.append(el('span', `See ${ds.length} designs`)); b.setAttribute('aria-label', `See ${ds.length} ${title.toLowerCase()} designs`);
    b.onclick = () => view(key, title); box.append(b);
  }
  let settle;
  slides.addEventListener('scroll', () => { clearTimeout(settle); settle = setTimeout(() => { if (!V.open) return; const i = Math.round(slides.scrollLeft / slides.clientWidth); if (i !== at && list[i]) { at = i; say(); } }, 120); });
  addEventListener('resize', () => V.open && go(at, true));
  $('v-prev').onclick = () => go(at - 1); $('v-next').onclick = () => go(at + 1);
  $('v-close').onclick = () => V.close();
  V.onclick = e => { if (e.target === V) V.close(); };
  V.addEventListener('keydown', e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { e.preventDefault(); go(at + k); } });
  $('v-quote').onclick = () => {
    const title = $('v-title').textContent.replace(/ designs$/, ''), start = title + ' design I like: ', x = $('extra');
    x.value = [start + list[at].name, ...x.value.split('\n').filter(l => l && !l.startsWith(start))].join('\n');
    back(); $('w-' + service).checked = true; mark('work', ''); $('more').open = true; save();
    V.close(); $('quote').scrollIntoView();
  };

  /* Menu, and "Get a quote" links that select the work */
  const menu = o => { $('nav').classList.toggle('open', o); $('menu').setAttribute('aria-expanded', o); };
  $('menu').onclick = () => menu(!$('nav').classList.contains('open'));
  $('nav').onclick = () => menu(false);
  addEventListener('keydown', e => { if (e.key === 'Escape' && $('nav').classList.contains('open')) { menu(false); $('menu').focus(); } });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-pick]'); if (!a) return;
    back(); $('w-' + a.dataset.pick).checked = true; mark('work', ''); save();
  });

  /* Moving product line: a second copy keeps it moving without a gap. Touching it stops it so a product is easy to tap. */
  const run = $('run'), copy = run.firstElementChild.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true'); copy.querySelectorAll('a').forEach(a => a.tabIndex = -1); run.append(copy);
  let rest;
  run.addEventListener('pointerdown', () => { run.classList.add('hold'); clearTimeout(rest); rest = setTimeout(() => run.classList.remove('hold'), 4000); });
  run.onclick = e => {
    const a = e.target.closest('a'); if (!a) return;
    e.preventDefault();
    const card = document.querySelector(a.getAttribute('href'));
    card.scrollIntoView({ block: 'center' });
    all('.found').forEach(c => c.classList.remove('found')); card.classList.add('found');
    setTimeout(() => card.classList.remove('found'), 3000);
    card.querySelector('a').focus({ preventScroll: true });
  };

  /* Floating button: hidden only while the banner button or the form is already on screen */
  const seen = new Set(), watch = new IntersectionObserver(es => {
    es.forEach(e => seen[e.isIntersecting ? 'add' : 'delete'](e.target)); $('float').classList.toggle('off', seen.size > 0);
  }, { rootMargin: '-72px 0px 0px' });
  watch.observe(document.querySelector('.hero .acts')); watch.observe($('quote'));

  /* Quotation form */
  const form = $('form'), KEY = 'newstar-quote';
  let spot = '';
  const val = n => (form.elements[n].value || '').trim();
  const works = () => all('input[name=work]:checked').map(i => i.value);
  const mobile = () => { let n = val('phone').replace(/\D/g, ''); if (n.length > 10) n = n.replace(/^(0091|91|0)/, ''); return /^[6-9]\d{9}$/.test(n) ? n : ''; };
  const mark = (k, t) => { $('e-' + k).textContent = t; $('f-' + k).classList.toggle('bad', !!t); const i = $(k); if (i) i.setAttribute('aria-invalid', !!t); };
  const checks = {
    work: () => works().length ? '' : 'Please choose at least one type of work, or "Not sure".',
    place: () => val('place') || spot ? '' : 'Please type the town or area of the site.',
    name: () => val('name') ? '' : 'Please type your name.',
    phone: () => !val('phone') ? 'Please type your mobile number.' : mobile() ? '' : 'Please check this number. It should be a 10-digit Indian mobile number.'
  };
  function message() {
    const m = mobile();
    return ['*Quotation request*', '',
      ['Name', val('name')], ['Mobile', `+91 ${m.slice(0, 5)} ${m.slice(5)}`], ['Work needed', works().join(', ')],
      ['Site location', val('place')], ['Map', spot], ['Project', val('project')], ['Size', val('size')], ['Needed', val('when')],
      ['Site visit', $('visit').checked ? 'Yes, please' : ''], ['Details', val('extra')]
    ].filter(x => !Array.isArray(x) || x[1]).map(x => Array.isArray(x) ? `${x[0]}: ${x[1]}` : x).join('\n');
  }
  function save() {
    try { sessionStorage.setItem(KEY, JSON.stringify({ spot, f: [...form.elements].filter(i => i.id && i.tagName !== 'BUTTON' && i.tagName !== 'FIELDSET').map(i => [i.id, /checkbox|radio/.test(i.type) ? i.checked : i.value]) })); } catch { }
  }
  function placed(s) { spot = s; $('geo-say').textContent = 'Map location added. Please also type the town or area if you can.'; $('geo').textContent = 'Remove map location'; mark('place', ''); }
  function back() { $('done').hidden = true; form.hidden = false; }
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY));
    if (s) { for (const [id, v] of s.f) if ($(id)) $(id)[typeof v === 'boolean' ? 'checked' : 'value'] = v; if (s.spot) placed(s.spot); if (val('project') || val('when') || val('size') || val('extra')) $('more').open = true; }
  } catch { }

  form.addEventListener('input', e => {
    const k = e.target.name; if (checks[k] && $('e-' + k).textContent) mark(k, checks[k]());
    if (!Object.keys(checks).some(c => $('e-' + c).textContent)) $('e-all').textContent = '';
    save();
  });
  $('geo').onclick = () => {
    if (spot) { spot = ''; $('geo').textContent = 'Use my current location'; $('geo-say').textContent = 'Map location removed.'; return save(); }
    const no = () => $('geo-say').textContent = 'We could not get your location. Please type the town or area above.';
    if (!navigator.geolocation) return no();
    $('geo-say').textContent = 'Finding your location...';
    navigator.geolocation.getCurrentPosition(p => { placed(`https://maps.google.com/?q=${p.coords.latitude.toFixed(6)},${p.coords.longitude.toFixed(6)}`); save(); }, no, { enableHighAccuracy: true, timeout: 12000 });
  };
  // The button is a real link, so phones open WhatsApp without blocking it as a pop-up.
  $('send').addEventListener('click', e => {
    const bad = Object.keys(checks).filter(k => { const t = checks[k](); mark(k, t); return t; });
    if (bad.length) {
      e.preventDefault(); $('e-all').textContent = 'Please fix the parts marked in red above.';
      return (bad[0] === 'work' ? $('w-stairs') : $(bad[0])).focus();
    }
    $('e-all').textContent = '';
    const m = message(), t = encodeURIComponent(m);
    $('send').href = $('again').href = 'https://wa.me/918075923813?text=' + t;
    $('mail').href = 'mailto:newstarmetfab@gmail.com?subject=' + encodeURIComponent('Quotation request from ' + val('name')) + '&body=' + encodeURIComponent(m.replace(/\*/g, '').replace(/\n/g, '\r\n'));
    $('msg').value = m; $('say').textContent = '';
    setTimeout(() => { form.hidden = true; $('done').hidden = false; $('done').focus({ preventScroll: true }); $('done').scrollIntoView(); }, 300);
  });
  $('send').addEventListener('keydown', e => { if (e.key === ' ') { e.preventDefault(); $('send').click(); } });
  form.addEventListener('submit', e => { e.preventDefault(); $('send').click(); });
  form.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input:not([type=checkbox],[type=radio])')) { e.preventDefault(); $('send').click(); } });
  $('edit').onclick = () => { back(); $('quote').scrollIntoView(); };
  $('copy').onclick = async () => {
    try { await navigator.clipboard.writeText($('msg').value); $('say').textContent = 'Copied. Paste it into any chat.'; }
    catch { $('msg').focus(); $('msg').select(); $('say').textContent = 'The message is selected below. Press and hold it, then choose Copy.'; }
  };
}
