// GM Naimur Rahman — Teacher Portfolio
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const bn = n => n.toLocaleString('bn-BD');

$('#year').textContent = bn(new Date().getFullYear()).replace(/,/g, '');

// Mobile nav
const navToggle = $('#navToggle'), navLinks = $('#navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
$$('#navLinks a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Reading progress
addEventListener('scroll', () => {
  const h = document.documentElement;
  $('#progressBar').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
}, { passive: true });

// Typing roles (home page only)
if ($('#typed')) {
const roles = ['ভবিষ্যৎ প্রাথমিক বিদ্যালয়ের শিক্ষক', 'ঢাকা বিশ্ববিদ্যালয় — দর্শনে অনার্স', 'তিন প্রজন্মের শিক্ষক পরিবারের সন্তান', 'প্রযুক্তি-সচেতন, চিন্তাশীল শিক্ষক হতে চাই'];
let ri = 0, ci = 0, deleting = false;
(function type() {
  const word = roles[ri];
  $('#typed').textContent = word.slice(0, ci);
  let delay = deleting ? 32 : 68;
  if (!deleting && ci === word.length) { delay = 1900; deleting = true; }
  else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; delay = 380; }
  else ci += deleting ? -1 : 1;
  setTimeout(type, delay);
})();

}

// Reveal on scroll + counters
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('visible');
  $$('[data-count]', e.target).concat(e.target.matches('[data-count]') ? [e.target] : []).forEach(count);
  io.unobserve(e.target);
}), { threshold: 0.16 });
$$('.reveal').forEach(el => io.observe(el));

function count(el) {
  if (el.dataset.done) return; el.dataset.done = 1;
  const target = +el.dataset.count, t0 = performance.now(), dur = 1500;
  (function tick(t) {
    const p = Math.min((t - t0) / dur, 1), ease = 1 - Math.pow(1 - p, 3);
    el.textContent = bn(Math.round(target * ease));
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

// Hero photo tilt (desktop pointer only)
const frame = $('.photo-frame');
if (frame && matchMedia('(pointer:fine)').matches) {
  frame.addEventListener('mousemove', e => {
    const r = frame.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    frame.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) scale(1.015)`;
  });
  frame.addEventListener('mouseleave', () => frame.style.transform = '');
}

// Gallery lightbox
const lightbox = $('#lightbox'), lightboxImg = $('#lightboxImg');
if (lightbox) {
$$('.gallery img').forEach(img => img.addEventListener('click', () => {
  lightboxImg.src = img.src; lightboxImg.alt = img.alt; lightbox.hidden = false;
}));
const closeLightbox = () => lightbox.hidden = true;
$('#lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
}

/* ---------- BLOG (public, read-only; writing happens in /admin/nrjalis) ---------- */
const BLOG_KEY = 'naimur-blog-posts';
const seedPosts = [{
  title: 'কেন আমি প্রাথমিক বিদ্যালয়ের শিক্ষক হতে চাই',
  tag: 'শিক্ষা',
  body: 'বাবার স্কুলের বেঞ্চে বসেই আমার পড়াশোনার শুরু। দাদা ছিলেন প্রধান শিক্ষক, বড় চাচা ছিলেন প্রধান শিক্ষক, বাবা এখনো আছেন।\n\nঢাকা বিশ্ববিদ্যালয়ে দর্শন পড়তে গিয়ে প্লেটোর কথা বারবার মনে হয়েছে — তিনি তাঁর পরিবারের জগৎটাকে ভেতর থেকে জানতেন বলেই Republic লিখতে পেরেছিলেন। আমিও প্রাথমিক শিক্ষার জগৎটাকে ভেতর থেকে জানি। সেই জানাটুকু দিয়েই গড়ে তুলতে চাই এমন শিক্ষার্থী, যারা জীবনে সত্যিই ভালো কিছু করবে।',
  date: '2026-12-26T00:00:00.000Z'
}];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function loadPosts() {
  try { const p = JSON.parse(localStorage.getItem(BLOG_KEY)); return Array.isArray(p) && p.length ? p : seedPosts; }
  catch { return seedPosts; }
}
if ($('#blogGrid')) {
  const posts = loadPosts();
  $('#blogGrid').innerHTML = posts.length ? posts.map(p => `
    <article class="post-card">
      <div class="post-meta"><span class="post-tag">${esc(p.tag || 'লেখা')}</span>
      <time>${new Date(p.date).toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' })}</time></div>
      <h3>${esc(p.title)}</h3><p>${esc(p.body)}</p>
    </article>`).join('')
    : '<p class="blog-empty">এখনো কোনো লেখা প্রকাশ হয়নি।</p>';
}

/* ---------- BANGLADESH: বিভাগ → জেলা → উপজেলা → ইউনিয়ন ---------- */
if ($('#geoGrid')) {
  const grid = $('#geoGrid'), crumbs = $('#crumbs'), status = $('#geoStatus'), search = $('#geoSearch');
  const LEVELS = ['বিভাগ', 'জেলা', 'উপজেলা', 'ইউনিয়ন'];
  const CHILD = ['districts', 'upazilas', 'unions', null];
  let data = null, path = [];   // path: [{level, item}]

  const infoBtn = $('#schoolInfoBtn'), info = $('#schoolInfo');
  infoBtn.addEventListener('click', () => {
    const open = info.hidden;
    info.hidden = !open;
    infoBtn.setAttribute('aria-expanded', String(open));
    if (open) $$('[data-count]', info).forEach(count);
  });

  fetch('bd-data.json').then(r => r.json()).then(d => { data = d; render(); })
    .catch(() => status.textContent = 'তথ্য লোড করা যায়নি। পেজটা আবার লোড করুন।');

  function currentList() {
    if (!path.length) return data;
    const last = path[path.length - 1];
    return last.item[CHILD[last.level]] || [];
  }
  function render() {
    $('#geoInfo').innerHTML = '';
    const level = path.length;
    const q = search.value.trim().toLowerCase();
    const list = currentList().filter(it => !q || it.n.includes(q) || it.e.toLowerCase().includes(q));
    crumbs.innerHTML =
      `<button type="button" data-crumb="-1" class="${level === 0 ? 'on' : ''}">🇧🇩 বাংলাদেশ</button>` +
      path.map((p, i) => `<span>›</span><button type="button" data-crumb="${i}" class="${i === path.length - 1 ? 'on' : ''}">${esc(p.item.n)} ${LEVELS[p.level]}</button>`).join('');
    $$('[data-crumb]', crumbs).forEach(b => b.addEventListener('click', () => {
      path = path.slice(0, +b.dataset.crumb + 1); search.value = ''; render();
    }));
    const mine = ['খুলনা', 'সাতক্ষীরা', 'শ্যামনগর', 'ভুরুলিয়া'];
    status.textContent = `${LEVELS[level]} বাছুন — মোট ${bn(list.length)}টি` +
      (level < 3 ? ` · ${LEVELS[level]}তে চাপ দিলে ${LEVELS[level + 1]} দেখাবে` : ' · এটাই শেষ ধাপ');
    grid.innerHTML = list.length ? list.map((it, i) => {
      const kids = CHILD[level] ? (it[CHILD[level]] || []).length : 0;
      return `<button type="button" class="geo-card${it.n === mine[level] ? ' mine' : ''}" data-i="${i}">
        <strong>${esc(it.n)}${it.n === mine[level] ? ' ⭐' : ''}</strong>
        <span>${esc(it.e)}</span>
        ${kids ? `<small>${bn(kids)}টি ${LEVELS[level + 1]} ›</small>` : '<small>ইউনিয়ন</small>'}
      </button>`;
    }).join('') : '<p class="blog-empty">কিছু পাওয়া যায়নি।</p>';
    $$('.geo-card', grid).forEach(card => card.addEventListener('click', () => {
      const item = list[+card.dataset.i];
      if (level >= 3) { showUnionInfo(item); return; }
      path.push({ level, item });
      search.value = ''; render();
      grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
  }
  search.addEventListener('input', render);

  function showUnionInfo(un) {
    const [div, dist, up] = path.map(p => p.item);
    const site = un.url ? `https://${un.url}` : null;
    const q = encodeURIComponent(`${un.n} ইউনিয়ন পরিষদ ${up.n} ফোন নম্বর`);
    $('#geoInfo').innerHTML = `
    <article class="union-info">
      <button class="union-close" type="button" aria-label="বন্ধ করুন">✕</button>
      <p class="eyebrow">ইউনিয়ন পরিষদ</p>
      <h3>${esc(un.n)} ইউনিয়ন</h3>
      <p class="union-path">${esc(div.n)} বিভাগ › ${esc(dist.n)} জেলা › ${esc(up.n)} উপজেলা › ${esc(un.n)} ইউনিয়ন</p>
      <div class="union-actions">
        ${site ? `<a class="btn btn-primary" href="${site}" target="_blank" rel="noopener">🌐 ইউনিয়ন পরিষদের অফিসিয়াল ওয়েবসাইট</a>` : ''}
        <a class="btn btn-ghost" href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener">📞 পরিষদের ফোন নম্বর খুঁজুন</a>
        ${up.url ? `<a class="btn btn-ghost" href="https://${up.url}" target="_blank" rel="noopener">🏛️ ${esc(up.n)} উপজেলা প্রশাসন</a>` : ''}
      </div>
      <p class="union-note">চেয়ারম্যান, সচিব ও সদস্যদের নাম-মোবাইল নম্বর, নোটিশ আর সেবার তথ্য অফিসিয়াল ওয়েবসাইটেই পাবেন। জন্ম নিবন্ধন, নাগরিক সনদ, ওয়ারিশ সনদসহ বেশিরভাগ সেবা ইউনিয়ন পরিষদ থেকেই দেওয়া হয়।</p>
      <h4>জরুরি হেল্পলাইন</h4>
      <div class="union-helplines">
        <a href="tel:999"><strong>৯৯৯</strong><span>পুলিশ · ফায়ার · অ্যাম্বুলেন্স</span></a>
        <a href="tel:333"><strong>৩৩৩</strong><span>সরকারি তথ্য ও সেবা</span></a>
        <a href="tel:16263"><strong>১৬২৬৩</strong><span>স্বাস্থ্য বাতায়ন</span></a>
        <a href="tel:109"><strong>১০৯</strong><span>নারী ও শিশু হেল্পলাইন</span></a>
        <a href="tel:1098"><strong>১০৯৮</strong><span>শিশু হেল্পলাইন</span></a>
        <a href="tel:1090"><strong>১০৯০</strong><span>দুর্যোগের আগাম বার্তা</span></a>
      </div>
    </article>`;
    $('.union-close').addEventListener('click', () => $('#geoInfo').innerHTML = '');
    $('#geoInfo').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

/* ---------- BACKGROUND MUSIC (YouTube) ----------
   Song: https://youtu.be/_-juMtTNgiU
   Browsers block sound autoplay, so: try to start immediately; if blocked,
   start on the visitor's first tap/click/keypress anywhere (switch stays ON).
   The ON/OFF choice is remembered in this browser. */
(function music() {
  const btn = $('#musicSwitch');
  if (!btn) return;
  const VIDEO_ID = '_-juMtTNgiU';
  let enabled = localStorage.getItem('naimur-music') !== 'off';
  let player = null, ready = false, started = false;

  const paint = () => {
    btn.setAttribute('aria-pressed', String(enabled));
    btn.classList.toggle('playing', enabled && started);
  };
  paint();

  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);

  window.onYouTubeIframeAPIReady = () => {
    player = new YT.Player('ytPlayer', {
      width: '1', height: '1', videoId: VIDEO_ID,
      playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: VIDEO_ID, playsinline: 1, rel: 0 },
      events: {
        onReady: () => { ready = true; if (enabled) tryPlay(); },
        onStateChange: e => {
          started = e.data === YT.PlayerState.PLAYING;
          if (e.data === YT.PlayerState.ENDED && enabled) player.playVideo();
          paint();
        }
      }
    });
  };

  function tryPlay() {
    if (!ready || !enabled) return;
    player.unMute();
    player.setVolume(55);
    player.playVideo();
  }
  // First interaction anywhere unlocks sound if autoplay was blocked.
  const unlock = () => { if (enabled && !started) tryPlay(); };
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev =>
    addEventListener(ev, unlock, { passive: true }));

  btn.addEventListener('click', e => {
    e.stopPropagation();
    enabled = !enabled;
    localStorage.setItem('naimur-music', enabled ? 'on' : 'off');
    if (enabled) tryPlay();
    else if (ready) { player.pauseVideo(); started = false; }
    paint();
  });
})();
