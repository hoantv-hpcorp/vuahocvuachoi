// Mockup helpers: icon sprite, shared navigation, and light interactions.
(() => {
  const P = {
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/>',
    retry: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
    words: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    chart: '<path d="M4 20V4"/><path d="M4 20h16"/><path d="m7 15 4-4 3 3 5-6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    flame: '<path d="M12 21c4 0 7-2.8 7-6.8 0-3.7-2.6-6-4.2-8.2-.3 2.2-1.4 3.4-2.8 4C12 7 10.6 4.6 8.5 3 8.8 6.5 5 9 5 14.2 5 18.2 8 21 12 21z"/>',
    sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>',
    zoom: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/><path d="M11 8v6M8 11h6"/>',
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m14 6 4 4"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    left: '<path d="m15 5-7 7 7 7"/>',
    right: '<path d="m9 5 7 7-7 7"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="m12 8 1.5 2.5L16 12l-2.5 1.5L12 16l-1.5-2.5L8 12l2.5-1.5z"/>',
    up: '<path d="M7 10v10H4V10zM7 10l4-7c1.5 0 2.5 1 2.2 2.6L12.6 9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7"/>',
    downvote: '<path d="M17 14V4h3v10zM17 14l-4 7c-1.5 0-2.5-1-2.2-2.6l.6-3.4H5a2 2 0 0 1-2-2.3l1.2-7A2 2 0 0 1 6.2 4H17"/>',
    filter: '<path d="M4 5h16l-6 8v6l-4-2v-4z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    grid: '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>',
    print: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19 13 11"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    logout: '<path d="M10 4H5v16h5"/><path d="M15 8l4 4-4 4M19 12H9"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13"/><path d="M12 8C10 4 6.5 4.5 7 7c.3 1 2 1 5 1zM12 8c2-4 5.5-3.5 5-1-.3 1-2 1-5 1z"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    swap: '<path d="M7 4 3 8l4 4"/><path d="M3 8h14"/><path d="m17 20 4-4-4-4"/><path d="M21 16H7"/>',
    play: '<path d="M7 4v16l13-8z"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    eraser: '<path d="m7 21-4-4L14 6l6 6-9 9z"/><path d="M7 21h13"/>',
    wand: '<path d="m4 20 12-12"/><path d="m14 6 4 4"/><path d="M18 2v3M16.5 3.5h3M21 8v2M20 9h2"/>',
  };
  const sprite = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
    Object.entries(P).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('') + '</svg>';
  document.body.insertAdjacentHTML('afterbegin', sprite);
  const icon = (n, cls = '') => `<svg class="i ${cls}"><use href="#i-${n}"/></svg>`;
  window.icon = icon;
  // <i data-i="star"></i> → svg
  document.querySelectorAll('[data-i]').forEach(el => { el.outerHTML = icon(el.dataset.i, el.className); });

  const NAV = {
    child: [
      ['home', 'Trang chủ', 'home.html', 'home'],
      ['exams', 'Đề thi', 'exams.html', 'book'],
      ['retry', 'Ôn câu sai', 'retry.html', 'retry', '4'],
      ['words', 'Từ vựng toán', 'words.html', 'words'],
      ['garden', 'Vườn sao', 'garden.html', 'star'],
    ],
    parent: [
      ['dashboard', 'Tổng quan', 'parent-dashboard.html', 'chart'],
      ['review', 'Chờ xem lại', 'review.html', 'eye', '1'],
      ['history', 'Lịch sử', 'history.html', 'clock'],
      ['settings', 'Gia đình & cài đặt', 'settings.html', 'settings'],
    ],
  };
  const side = document.querySelector('[data-nav]');
  if (side) {
    const mode = side.dataset.nav, active = side.dataset.active;
    const items = NAV[mode].map(([k, l, h, ic, b]) => `<a class="nav-item${k === active ? ' on' : ''}" href="${h}">${icon(ic)}${l}${b ? `<span class="badge">${b}</span>` : ''}</a>`).join('');
    const foot = mode === 'child'
      ? `<a class="mode-switch" href="pin.html">${icon('lock', 'sm')}Khu vực bố mẹ</a>
         <a class="me" href="family.html"><span class="avatar av-sun">N</span><div><b>Bé Na</b><span>Lớp 2 · Đổi người học</span></div></a>`
      : `<a class="mode-switch" href="home.html">${icon('swap', 'sm')}Về chế độ của con</a>
         <a class="me" href="settings.html"><span class="avatar av-leaf">M</span><div><b>Mẹ Na</b><span>Phụ huynh · Đăng xuất</span></div></a>`;
    side.className = 'side';
    side.innerHTML = `<a class="brand" href="index.html"><span class="brand-mark">${icon('leaf')}</span><div>Luyện đề cùng con<small>${mode === 'child' ? 'Góc học của con' : 'Góc của bố mẹ'}</small></div></a>
      <div class="side-label">${mode === 'child' ? 'Học' : 'Theo dõi'}</div>${items}<div class="side-foot">${foot}</div>`;
    const tab = document.createElement('nav');
    tab.className = 'tabbar';
    tab.innerHTML = NAV[mode].slice(0, 5).map(([k, l, h, ic]) => `<a class="${k === active ? 'on' : ''}" href="${h}">${icon(ic)}${l.split(' ')[0] === 'Gia' ? 'Cài đặt' : l}</a>`).join('');
    document.body.appendChild(tab);
  }

  // Interactions
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-pick]');
    if (t) { t.parentElement.querySelectorAll('[data-pick]').forEach(b => b.classList.remove(t.dataset.pick)); t.classList.add(t.dataset.pick); }
    const tg = e.target.closest('[data-toggle]');
    if (tg) { document.getElementById(tg.dataset.toggle)?.classList.toggle('open'); tg.classList.toggle('active'); }
    const tc = e.target.closest('[data-toggle-class]');
    if (tc) tc.classList.toggle(tc.dataset.toggleClass);
    const op = e.target.closest('[data-open]');
    if (op) document.getElementById(op.dataset.open)?.classList.add('open');
    const cl = e.target.closest('[data-close]');
    if (cl) cl.closest('.scrim')?.classList.remove('open');
    if (e.target.classList.contains('scrim')) e.target.classList.remove('open');
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.scrim.open').forEach(s => s.classList.remove('open')); });
})();
