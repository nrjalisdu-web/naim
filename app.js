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

/* ---------- BLOG (browser storage + backup) ---------- */
if ($('#blogGrid')) {
const KEY = 'naimur-blog-posts';
const seed = [{
  title: 'কেন আমি প্রাথমিক বিদ্যালয়ের শিক্ষক হতে চাই',
  tag: 'শিক্ষা',
  body: 'আমার দাদা ছিলেন প্রধান শিক্ষক, বড় চাচা ছিলেন প্রধান শিক্ষক, বাবা প্রধান শিক্ষক। বাবার স্কুলের বেঞ্চে বসেই আমার পড়াশোনার শুরু।\n\nঢাকা বিশ্ববিদ্যালয়ে দর্শন পড়তে গিয়ে প্লেটোর কথা ভেবেছি — তিনি তাঁর পরিবারের জগৎটাকে ভেতর থেকে জানতেন বলেই Republic লিখতে পেরেছিলেন। আমিও প্রাথমিক শিক্ষার জগৎটাকে ভেতর থেকে জানি। সেই জানা দিয়েই আমি গড়ে তুলতে চাই এমন শিক্ষার্থী, যারা জীবনে সত্যিই ভালো কিছু করবে।',
  date: new Date().toISOString()
}];
const loadPosts = () => { try { return JSON.parse(localStorage.getItem(KEY)) || seed; } catch { return seed; } };
const savePosts = p => localStorage.setItem(KEY, JSON.stringify(p));
let posts = loadPosts();

function renderPosts() {
  const grid = $('#blogGrid');
  if (!posts.length) { grid.innerHTML = '<p class="blog-empty">এখনো কোনো লেখা নেই। “নতুন লেখা লিখুন” দিয়ে শুরু করুন ✍️</p>'; return; }
  grid.innerHTML = posts.map((p, i) => `
    <article class="post-card">
      <div class="post-meta"><span class="post-tag">${esc(p.tag || 'লেখা')}</span>
      <time>${new Date(p.date).toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' })}</time></div>
      <h3>${esc(p.title)}</h3><p>${esc(p.body)}</p>
      <button class="post-delete" data-del="${i}" type="button">মুছে ফেলুন</button>
    </article>`).join('');
  $$('[data-del]', grid).forEach(b => b.addEventListener('click', () => {
    if (confirm('এই লেখাটা মুছে ফেলবেন?')) { posts.splice(+b.dataset.del, 1); savePosts(posts); renderPosts(); }
  }));
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
renderPosts();

const editor = $('#blogEditor');
$('#newPostBtn').addEventListener('click', () => { editor.hidden = false; $('#postTitle').focus(); editor.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
$('#cancelPostBtn').addEventListener('click', () => { editor.hidden = true; editor.reset(); });
editor.addEventListener('submit', e => {
  e.preventDefault();
  posts.unshift({ title: $('#postTitle').value.trim(), tag: $('#postTag').value.trim(), body: $('#postBody').value.trim(), date: new Date().toISOString() });
  savePosts(posts); renderPosts(); editor.reset(); editor.hidden = true;
  $('#blogGrid').scrollIntoView({ behavior: 'smooth' });
});
$('#exportBtn').addEventListener('click', () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(posts, null, 2)], { type: 'application/json' }));
  a.download = 'naimur-blog-backup.json'; a.click(); URL.revokeObjectURL(a.href);
});
$('#importInput').addEventListener('change', async e => {
  const file = e.target.files[0]; if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!Array.isArray(data)) throw 0;
    posts = data; savePosts(posts); renderPosts(); alert('ব্যাকআপ ফিরিয়ে আনা হয়েছে ✅');
  } catch { alert('ফাইলটা পড়া যায়নি। সঠিক ব্যাকআপ ফাইল দিন।'); }
  e.target.value = '';
});

}

/* ---------- BANGLADESH EXPLORER: 8 divisions, 64 districts ---------- */
const DIVISIONS = {
  'ঢাকা': [['ঢাকা','Dhaka'],['ফরিদপুর','Faridpur'],['গাজীপুর','Gazipur'],['গোপালগঞ্জ','Gopalganj'],['কিশোরগঞ্জ','Kishoreganj'],['মাদারীপুর','Madaripur'],['মানিকগঞ্জ','Manikganj'],['মুন্সীগঞ্জ','Munshiganj'],['নারায়ণগঞ্জ','Narayanganj'],['নরসিংদী','Narsingdi'],['রাজবাড়ী','Rajbari'],['শরীয়তপুর','Shariatpur'],['টাঙ্গাইল','Tangail']],
  'চট্টগ্রাম': [['বান্দরবান','Bandarban'],['ব্রাহ্মণবাড়িয়া','Brahmanbaria'],['চাঁদপুর','Chandpur'],['চট্টগ্রাম','Chattogram'],['কুমিল্লা','Cumilla'],['কক্সবাজার',"Cox's Bazar"],['ফেনী','Feni'],['খাগড়াছড়ি','Khagrachhari'],['লক্ষ্মীপুর','Lakshmipur'],['নোয়াখালী','Noakhali'],['রাঙ্গামাটি','Rangamati']],
  'খুলনা': [['বাগেরহাট','Bagerhat'],['চুয়াডাঙ্গা','Chuadanga'],['যশোর','Jashore'],['ঝিনাইদহ','Jhenaidah'],['খুলনা','Khulna'],['কুষ্টিয়া','Kushtia'],['মাগুরা','Magura'],['মেহেরপুর','Meherpur'],['নড়াইল','Narail'],['সাতক্ষীরা','Satkhira']],
  'রাজশাহী': [['বগুড়া','Bogura'],['জয়পুরহাট','Joypurhat'],['নওগাঁ','Naogaon'],['নাটোর','Natore'],['চাঁপাইনবাবগঞ্জ','Chapainawabganj'],['পাবনা','Pabna'],['রাজশাহী','Rajshahi'],['সিরাজগঞ্জ','Sirajganj']],
  'বরিশাল': [['বরগুনা','Barguna'],['বরিশাল','Barishal'],['ভোলা','Bhola'],['ঝালকাঠি','Jhalokati'],['পটুয়াখালী','Patuakhali'],['পিরোজপুর','Pirojpur']],
  'সিলেট': [['হবিগঞ্জ','Habiganj'],['মৌলভীবাজার','Moulvibazar'],['সুনামগঞ্জ','Sunamganj'],['সিলেট','Sylhet']],
  'রংপুর': [['দিনাজপুর','Dinajpur'],['গাইবান্ধা','Gaibandha'],['কুড়িগ্রাম','Kurigram'],['লালমনিরহাট','Lalmonirhat'],['নীলফামারী','Nilphamari'],['পঞ্চগড়','Panchagarh'],['রংপুর','Rangpur'],['ঠাকুরগাঁও','Thakurgaon']],
  'ময়মনসিংহ': [['জামালপুর','Jamalpur'],['ময়মনসিংহ','Mymensingh'],['নেত্রকোণা','Netrokona'],['শেরপুর','Sherpur']]
};
if ($('#districtGrid')) {
const districts = Object.entries(DIVISIONS).flatMap(([div, list]) => list.map(([bnName, en]) => ({ bnName, en, div })));
let activeDivision = 'সব';

const chipsBox = $('#divisionChips');
['সব', ...Object.keys(DIVISIONS)].forEach(div => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'chip' + (div === 'সব' ? ' active' : '');
  b.textContent = div === 'সব' ? 'সব বিভাগ (৬৪ জেলা)' : `${div} বিভাগ`;
  b.addEventListener('click', () => {
    activeDivision = div;
    $$('.chip', chipsBox).forEach(c => c.classList.toggle('active', c === b));
    renderDistricts();
  });
  chipsBox.appendChild(b);
});

function renderDistricts() {
  const q = $('#districtSearch').value.trim().toLowerCase();
  const list = districts.filter(d =>
    (activeDivision === 'সব' || d.div === activeDivision) &&
    (!q || d.bnName.includes(q) || d.en.toLowerCase().includes(q)));
  $('#districtGrid').innerHTML = list.length ? list.map(d => `
    <article class="district-card${d.en === 'Satkhira' ? ' mine' : ''}">
      <h3>${d.bnName}${d.en === 'Satkhira' ? ' ⭐' : ''}</h3>
      <p class="en">${d.en} District</p>
      <span class="div">${d.div} বিভাগ</span><br>
      <a href="https://www.bangladesh.gov.bd" target="_blank" rel="noopener">অফিসিয়াল তথ্য বাতায়ন →</a>
    </article>`).join('')
    : '<p class="blog-empty">কোনো জেলা পাওয়া যায়নি। অন্য নামে খুঁজুন।</p>';
}
$('#districtSearch').addEventListener('input', renderDistricts);
renderDistricts();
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
