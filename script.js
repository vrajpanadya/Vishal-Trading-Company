// ===== INIT =====
window.addEventListener('load', () => {
  animateStats();
  initReveal();
});

// ===== NAVIGATION =====
function showSection(id) {
  document.querySelectorAll('.page-section, section[id]').forEach(s => {
    s.classList.add('hidden');
  });
  const target = document.getElementById(id);
  if (!target) return;
  target.classList.remove('hidden');
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.section === id);
  });
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  nav.classList.remove('open');
  toggle.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(initReveal, 100);
}

const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', () => {
  const nav = document.getElementById('mainNav');
  const open = nav.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
});

// ===== HEADER SCROLL =====
window.addEventListener('scroll', () => {
  document.getElementById('siteHeader').classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
});
document.getElementById('scrollTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== TYPEWRITER =====
const words = ['Industrial Tools.', 'Lifting Solutions.', 'Hydraulic Equipment.', 'Rigging Hardware.'];
let wi = 0, pos = 0, dir = 1;
const twEl = document.getElementById('tw');
function typeStep() {
  if (!twEl) return;
  twEl.textContent = words[wi].slice(0, pos);
  pos += dir;
  if (pos > words[wi].length) { dir = -1; setTimeout(typeStep, 1200); return; }
  if (pos === 0 && dir === -1) { dir = 1; wi = (wi + 1) % words.length; }
  setTimeout(typeStep, dir === 1 ? 75 : 40);
}
typeStep();

// ===== COUNTER =====
function animateStats() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    let current = 0;
    const inc = target / 50;
    const timer = setInterval(() => {
      current = Math.min(current + inc, target);
      el.textContent = Math.floor(current);
      if (current >= target) clearInterval(timer);
    }, 30);
  });
}

// ===== SCROLL REVEAL =====
function initReveal() {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
}
initReveal();

// ===== MARQUEE =====
(function () {
  const track = document.getElementById('track');
  const group = document.getElementById('group');
  if (!track || !group) return;
  const imgs = Array.from(group.querySelectorAll('img'));
  let pending = imgs.filter(i => !i.complete).length;
  function start() {
    track.appendChild(group.cloneNode(true));
    const w = Math.round(group.getBoundingClientRect().width) + 16;
    const name = 'marquee' + Date.now();
    const style = document.createElement('style');
    style.textContent = `@keyframes ${name}{0%{transform:translateX(0)}100%{transform:translateX(-${w}px)}}`;
    document.head.appendChild(style);
    track.style.animation = `${name} 35s linear infinite`;
    track.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
    track.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
  }
  if (pending === 0) { start(); return; }
  imgs.forEach(img => {
    const done = () => { pending--; if (!pending) start(); };
    if (!img.complete) { img.addEventListener('load', done); img.addEventListener('error', done); }
  });
})();

// ===== PRODUCTS =====
const products = [
  { img:'img/2.webp', title:'Alloy Steel Sling Eye Hook', desc:'High-integrity sling hooks engineered for load-bearing operations.', specs:['Material: G80 alloy steel','Capacity: 1T to 5T','Use Case: Chain slings, logistics'], tag:'chain', category:'chain'},
  { img:'img/5.jpg', title:'Four-Leg Chain Sling with Hooks', desc:'Multi-point load-distribution chain sling for optimized stability.', specs:['Capacity: 1T to 10T','Legs: 4-leg alloy chain','Chain Grade: G80 / G100'], tag:'chain', category:'chain'},
  { img:'img/10.jpg', title:'Vital Chain Pulley Block', desc:'Light-duty variant optimized for ergonomic lifting workflows.', specs:['Capacity: 1T to 3T','Chain Material: Alloy steel','Hook: Forged swivel hook with latch'], tag:'hoist', category:'hoist'},
  { img:'img/11.jpg', title:'Hand Operated Chain Pulley Block', desc:'Manually operated chain block for controlled, geared lifting on site.', specs:['Material: Alloy Steel','Capacity: 2T / 5T / 10T','Operation: Hand chain, geared mechanism'], tag:'hoist', category:'hoist'},
  { img:'img/12.jpg', title:'Connecting Link', desc:'Load-rated coupling hardware for chain assemblies.', specs:['Type: Hammerlock connecting link','Capacity: 1T to 8T','Material: G80 forged alloy'], tag:'hardware', category:'hardware'},
  { img:'img/15.jpg', title:'Manual Chain Pulley Block', desc:'Traditional manual hoisting block for industrial lifting.', specs:['Capacity: 1T to 2T','Housing: Heavy-gauge steel'], tag:'hoist', category:'hoist'},
  { img:'img/16.jpg', title:'Electric Chain Hoist', desc:'Motorized chain-driven hoist for high-throughput material movement.', specs:['Capacity: 1T to 5T','Power: 3-phase','Lift Height: 6m to 12m'], tag:'hoist', category:'hoist'},
  { img:'img/21.jpg', title:'Industrial Wire Rope Hoist', desc:'High-performance hoist for sustained heavy-duty industrial lifting.', specs:['Capacity: 3T to 10T','Rope: Steel wire rope','Motor: Heavy-duty industrial'], tag:'hoist', category:'hoist'},
  { img:'img/22.jpg', title:'D-Shackle', desc:'Straight-load shackle for linear rigging workflows.', specs:['Type: Dee shackle with screw pin','Capacity: 0.5T to 5T','Finish: Galvanized zinc'], tag:'hardware', category:'hardware'},
  { img:'img/26.jpg', title:'G80 Load Chain', desc:'High-strength alloy load chain for hoists and material handling.', specs:['Grade: G80','Diameter: 5mm to 15mm','Finish: Black oxide'], tag:'chain', category:'chain'},
  { img:'img/27.jpg', title:'Wire Rope Sling', desc:'Heavy-duty steel wire rope sling for secure lifting performance.', specs:['Material: Galvanized steel wire','Construction: 6x19 / 6x37','End Fittings: Soft/Hard thimble loops'], tag:'chain', category:'chain'},
  { img:'img/30.jpg', title:'Permanent Magnetic Lifter', desc:'High-performance magnetic lifter for steel handling.', specs:['Capacity: 600kg max','Stroke: 150mm','Temperature Range: -40°C to 80°C'], tag:'hoist', category:'hoist'},
  { img:'img/33.jpg', title:'Polyester Sling Belt 1 to 10 Ton', desc:'Flat woven polyester sling belt for safe, surface-friendly load lifting.', specs:['Capacity: 1T to 10T','Material: Polyester webbing','Width: 30mm to 90mm (capacity dependent)'], tag:'chain', category:'chain'},
  { img:'img/35.jpg', title:'Ratchet Lashing Belt', desc:'Cargo restraint system for controlled load tightening.', specs:['Width: 25mm / 35mm / 50mm','Capacity: 1T to 5T','Material: Polyester webbing'], tag:'hardware', category:'hardware'},
  { img:'img/36.jpg', title:'Eye Bolt', desc:'Threaded lifting point suitable for vertical or angled loading.', specs:['Material: Forged carbon steel','Finish: Galvanized','Size: M6 to M30'], tag:'hardware', category:'hardware'},
  { img:'img/37.webp', title:'Wire Rope Clip', desc:'Heavy-duty rope clamp used to secure wire rope loops.', specs:['Material: Forged steel','Size: 6mm to 20mm','Finish: Black oxide'], tag:'hardware', category:'hardware'},
  { img:'img/1.webp', title:'Eye Hoist Hook', desc:'Alloy steel eye hook with safety latch for overhead lifting rigs.', specs:['Material: Drop-forged alloy steel','Capacity: 1T to 5T','Finish: Red enamel coated'], tag:'hardware', category:'hardware'},
  { img:'img/4.jpg', title:'Multi-Leg Chain Sling Set', desc:'Two and three-leg alloy chain slings for balanced multi-point lifting.', specs:['Legs: 2-leg / 3-leg configurations','Capacity: 1T to 8T','Chain Grade: G80'], tag:'chain', category:'chain'},
  { img:'img/7.jpg', title:'Lever Hoist (Come-Along)', desc:'Compact hand-operated lever hoist for pulling and lifting in tight spaces.', specs:['Capacity: up to 3T','Lift Height: 1.5m to 3m','Chain: G80 hardened alloy'], tag:'hoist', category:'hoist'},
  { img:'img/8.jpg', title:'Manual Chain Hoist – 2 Ton', desc:'Geared manual chain block delivering smooth, controlled lifting.', specs:['Capacity: 2T','Standard Lift: 3m','Housing: Cast iron / steel'], tag:'hoist', category:'hoist'},
  { img:'img/13.jpg', title:'Master Link with Weld-On Rings', desc:'Central connecting link assembly used to join multi-leg chain slings.', specs:['Material: Forged alloy steel','Capacity: 1T to 10T','Finish: Zinc plated'], tag:'hardware', category:'hardware'},
  { img:'img/14.webp', title:'Snatch Block Pulley', desc:'Heavy-duty pulley block for redirecting load paths in rigging setups.', specs:['Capacity: up to 5T','Sheave: Hardened steel','Body: Cast steel frame'], tag:'hoist', category:'hoist'},
  { img:'img/17.png', title:'Multi-Fall Chain Block', desc:'High-capacity chain pulley block with multiple load falls for heavier lifts.', specs:['Capacity: up to 10T','Chain Falls: Dual/multi-fall design','Hooks: Forged with safety latch'], tag:'hoist', category:'hoist'},
  { img:'img/18.jpg', title:'Electric Wire Rope Hoist (I-Beam Mounted)', desc:'Rail-mounted electric hoist for repeated overhead lifting on a fixed track.', specs:['Capacity: 1T to 5T','Mounting: I-beam trolley','Control: Pendant push-button'], tag:'hoist', category:'hoist'},
  { img:'img/19.jpg', title:'Overhead Electric Hoist', desc:'Ceiling-mounted electric hoist for workshop and warehouse lifting stations.', specs:['Capacity: 1T to 3T','Power: Single/3-phase','Lift Height: up to 6m'], tag:'hoist', category:'hoist'},
  { img:'img/20.jpg', title:'Portable Electric Hoist with Remote', desc:'Mobile electric winch with wired remote for flexible on-site lifting.', specs:['Capacity: 500kg to 1T','Control: Wired remote','Cable: Steel wire rope'], tag:'hoist', category:'hoist'},
  { img:'img/23.jpg', title:'Bow Shackle', desc:'Wide-bodied screw-pin shackle for angled and multi-directional loading.', specs:['Type: Bow shackle with screw pin','Capacity: 0.5T to 8.5T','Finish: Galvanized'], tag:'hardware', category:'hardware'},
  { img:'img/24.webp', title:'Screw Pin Dee Shackle Set', desc:'Set of straight-body dee shackles for general rigging connections.', specs:['Type: Dee shackle, screw pin','Capacity: 0.5T to 5T','Finish: Galvanized zinc'], tag:'hardware', category:'hardware'},
  { img:'img/28.jpg', title:'Galvanized Steel Wire Rope (Coil)', desc:'Corrosion-resistant wire rope supplied in bulk coil for custom sling fabrication.', specs:['Construction: 6x19 / 6x37','Diameter: 6mm to 32mm','Finish: Hot-dip galvanized'], tag:'chain', category:'chain'},
  { img:'img/31.jpg', title:'Permanent Magnetic Lifter – Heavy Duty', desc:'On/off magnetic lifter with lever control for fast steel plate handling.', specs:['Capacity: up to 1000kg','Operation: Manual lever switch','Use: Flat steel plate lifting'], tag:'hoist', category:'hoist'},
  { img:'img/32.jpg', title:'Flat Webbing Sling', desc:'Single flat polyester sling for soft, surface-safe load lifting.', specs:['Width: 25mm to 60mm','Capacity: 1T to 3T','Material: Polyester webbing'], tag:'chain', category:'chain'},
  { img:'img/34.jpg', title:'Color-Coded Round Sling Set', desc:'Round polyester slings in capacity-coded colors for quick identification.', specs:['Capacity: 1T to 10T (color-coded)','Material: Endless polyester yarn','Cover: Abrasion-resistant sleeve'], tag:'chain', category:'chain'},
  { img:'img/38.jpg', title:'Wire Rope Clips (Stainless Steel)', desc:'Corrosion-resistant U-bolt clips for terminating wire rope ends.', specs:['Material: Stainless steel','Size: 3mm to 16mm','Type: U-bolt saddle clamp'], tag:'hardware', category:'hardware'},
  { img:'img/39.jpg', title:'Wire Rope Clips (Bulldog Grips)', desc:'Forged steel bulldog grips for securing wire rope terminations.', specs:['Material: Forged carbon steel','Size: 6mm to 20mm','Finish: Black / galvanized'], tag:'hardware', category:'hardware'},
  { img:'img/40.jpg', title:'Turnbuckle (Hook & Eye)', desc:'Adjustable tensioning turnbuckle for rigging and cargo securing.', specs:['Type: Hook & eye / jaw & jaw','Capacity: 0.5T to 3T','Material: Forged steel'], tag:'hardware', category:'hardware'},
  { img:'img/41.jpg', title:'Adjustable Wrench Set', desc:'Precision-forged adjustable wrenches for maintenance and rigging tasks.', specs:['Sizes: 6", 8", 10" set','Material: Chrome vanadium steel','Finish: Mirror polished'], tag:'hardware', category:'hardware'},
];

const tagLabels = { chain:'Chain & Slings', hoist:'Hoists & Lifters', hardware:'Hardware' };
const grid = document.getElementById('productgrid');

function renderProducts(filter) {
  if (!grid) return;
  grid.innerHTML = '';
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  filtered.forEach((p, idx) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.style.animationDelay = `${idx * 0.05}s`;
    const msg = encodeURIComponent(`Hi, I'm interested in: ${p.title}`);
    card.innerHTML = `
      <div class="product-card-img">
        <img src="${p.img}" alt="${p.title}" loading="lazy">
        <span class="product-card-tag">${tagLabels[p.tag] || p.tag}</span>
      </div>
      <div class="product-card-body">
        <h3>${p.title}</h3>
        <p class="desc">${p.desc}</p>
        <ul class="product-specs">${p.specs.map(s => `<li>${s}</li>`).join('')}</ul>
        <div class="product-card-action">
          <a href="https://wa.me/919924317740?text=${msg}" class="product-inquiry" target="_blank" rel="noopener">
            <i class="fab fa-whatsapp"></i> Inquire on WhatsApp
          </a>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}
renderProducts('all');

// ===== Home page: Hot Deals & Most Popular Products =====
function renderDealCard(p) {
  const msg = encodeURIComponent(`Hi, I'm interested in: ${p.title}`);
  const card = document.createElement('a');
  card.className = 'deal-card reveal';
  card.href = `https://wa.me/919924317740?text=${msg}`;
  card.target = '_blank';
  card.rel = 'noopener';
  card.innerHTML = `
    <div class="deal-card-img"><img src="${p.img}" alt="${p.title}" loading="lazy"></div>
    <div class="deal-card-body">
      <h4>${p.title}</h4>
      <span class="deal-card-link">Enquire Now <i class="fas fa-arrow-right"></i></span>
    </div>`;
  return card;
}

const hotDealsGrid = document.getElementById('hotDealsGrid');
if (hotDealsGrid) {
  const hotDealTitles = ['Hand Operated Chain Pulley Block','Multi-Fall Chain Block','Bow Shackle','Galvanized Steel Wire Rope (Coil)','Electric Wire Rope Hoist (I-Beam Mounted)','Polyester Sling Belt 1 to 10 Ton'];
  hotDealTitles.forEach(t => {
    const p = products.find(x => x.title === t);
    if (p) hotDealsGrid.appendChild(renderDealCard(p));
  });
}

const popularGrid = document.getElementById('popularGrid');
if (popularGrid) {
  const popularTitles = ['Vital Chain Pulley Block','Alloy Steel Sling Eye Hook','Turnbuckle (Hook & Eye)','Wire Rope Clips (Bulldog Grips)','Screw Pin Dee Shackle Set','Snatch Block Pulley'];
  popularTitles.forEach(t => {
    const p = products.find(x => x.title === t);
    if (p) popularGrid.appendChild(renderDealCard(p));
  });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(btn.dataset.filter);
  });
});

// ===== GALLERY + LIGHTBOX =====
const galleryImgs = ['img/1.webp','img/2.webp','img/3.jpg','img/4.jpg','img/5.jpg','img/6.jpg','img/7.jpg','img/8.jpg','img/9.jpg','img/10.jpg','img/11.jpg','img/12.jpg','img/13.jpg','img/14.webp','img/15.jpg','img/16.jpg','img/17.png','img/18.jpg','img/19.jpg','img/20.jpg','img/21.jpg','img/22.jpg','img/23.jpg','img/24.webp','img/25.jpg','img/26.jpg','img/27.jpg','img/28.jpg','img/29.jpg','img/30.jpg','img/31.jpg','img/32.jpg','img/33.jpg','img/34.jpg','img/35.jpg','img/36.jpg','img/37.webp','img/38.jpg','img/39.jpg','img/40.jpg','img/41.jpg','img/42.webp'];
const gg = document.getElementById('galleryGrid');
let lightboxIdx = 0;

if (gg) {
  galleryImgs.forEach((src, idx) => {
    const div = document.createElement('div');
    div.className = 'gallery-item';
    div.style.animationDelay = `${idx * 0.03}s`;
    div.innerHTML = `<img src="${src}" alt="Product ${idx + 1}" loading="lazy">`;
    div.addEventListener('click', () => openLightbox(idx));
    gg.appendChild(div);
  });
}

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

function openLightbox(idx) {
  lightboxIdx = idx;
  lightboxImg.src = galleryImgs[idx];
  lightbox.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.add('hidden');
  document.body.style.overflow = '';
}

function navLightbox(dir) {
  lightboxIdx = (lightboxIdx + dir + galleryImgs.length) % galleryImgs.length;
  lightboxImg.src = galleryImgs[lightboxIdx];
}

document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev').addEventListener('click', () => navLightbox(-1));
document.getElementById('lightboxNext').addEventListener('click', () => navLightbox(1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (lightbox.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navLightbox(-1);
  if (e.key === 'ArrowRight') navLightbox(1);
});

// ===== CONTACT FORM =====
// Opens the visitor's own email app with everything pre-filled, addressed
// to vishalmali0204@gmail.com. No server, SMTP, or Node setup required —
// just open index.html in any browser and it works.
const CONTACT_EMAIL = 'vishalmali0204@gmail.com';

const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const subject = form.subject.value.trim() || 'General Inquiry';
    const message = form.message.value.trim();

    const body =
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n\n` +
      `${message}`;

    const mailtoUrl =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent('Website Enquiry: ' + subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;

    const btn = form.querySelector('button[type=submit]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Opening your email app...';
    btn.style.background = '#16a34a';
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
}
