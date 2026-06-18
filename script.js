/**
 * Kan An Dour — Le chant de l'eau
 * Kayak Ria d'Etel & Scorff · Morbihan, Bretagne
 * Script principal
 */

'use strict';

/* ══ CONFIG EMAILJS ══════════════════════════════════
   1. Créez un compte sur https://www.emailjs.com
   2. Ajoutez un service email lié à : contact.kanandour@gmail.com
   3. Créez des templates avec les variables :
      Réservation/Projet : {{last_name}}, {{first_name}},
        {{email}}, {{phone}}, {{project_type}}, {{message}}
      Contact : {{contact_name}}, {{contact_email}},
        {{contact_message}}
   4. Remplacez les constantes ci-dessous
   ════════════════════════════════════════════════ */
const EMAILJS_KEY         = 'gmail_kanandour';
const EMAILJS_SID         = 'service_cgcre4m';
const EMAILJS_TID_PROJET  = 'VOTRE_TEMPLATE_PROJET';
const EMAILJS_TID_CONTACT = 'VOTRE_TEMPLATE_CONTACT';

/* ══ HORAIRES ════════════════════════════════════════ */
const HOURS = [
  { label: 'Lundi',     o: null,    c: null    },
  { label: 'Mardi',     o: '09:00', c: '18:00' },
  { label: 'Mercredi',  o: '09:00', c: '18:00' },
  { label: 'Jeudi',     o: '09:00', c: '18:00' },
  { label: 'Vendredi',  o: '09:00', c: '18:00' },
  { label: 'Samedi',    o: '08:00', c: '19:00' },
  { label: 'Dimanche',  o: '08:00', c: '17:00' }
];

function buildHours() {
  const ul    = document.getElementById('hoursListMer');
  const badge = document.getElementById('hoursBadgeMer');
  if (!ul || !badge) return;

  const now   = new Date();
  const today = (now.getDay() + 6) % 7; // 0=lundi
  const nowM  = now.getHours() * 60 + now.getMinutes();

  HOURS.forEach((h, i) => {
    const li = document.createElement('li');
    li.className = 'h-row' + (i === today ? ' today' : '');
    li.innerHTML = `
      <span class="h-day">${h.label}${i === today ? ' <small style="opacity:.5;font-size:.68em">(auj.)</small>' : ''}</span>
      ${h.o ? `<span class="h-time">${h.o} – ${h.c}</span>` : '<span class="h-closed">Fermé</span>'}
    `;
    ul.appendChild(li);
  });

  const t = HOURS[today];
  let open = false;
  if (t.o) {
    const [oh, om] = t.o.split(':').map(Number);
    const [ch, cm] = t.c.split(':').map(Number);
    open = nowM >= oh * 60 + om && nowM < ch * 60 + cm;
  }

  if (open) {
    badge.innerHTML = `<span class="hb-dot"></span> Disponible maintenant · jusqu'à ${t.c}`;
    badge.className = 'hours-badge hb-open';
  } else {
    let next = '';
    for (let d = 1; d <= 7; d++) {
      const nx = HOURS[(today + d) % 7];
      if (nx.o) { next = ` · Prochain : ${nx.label} ${nx.o}`; break; }
    }
    badge.innerHTML = `<span class="hb-dot"></span> Hors disponibilité${next}`;
    badge.className = 'hours-badge hb-closed';
  }
}

/* ══ CARTE INTERACTIVE — 1 Kergarnec, 56550 Locoal-Mendon ══ */
function initMap() {
  const el = document.getElementById('leafMap');
  if (!el || typeof L === 'undefined') return;

  // Coordonnées approximatives pour 1 Kergarnec, Locoal-Mendon
  const LAT = 47.7124, LNG = -3.1458;

  const map = L.map('leafMap', {
    center: [LAT, LNG],
    zoom: 13,
    scrollWheelZoom: false
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19
  }).addTo(map);

  const icon = L.divIcon({
    className: '',
    html: `
      <div style="
        width:50px;height:50px;
        background:linear-gradient(135deg,#2A8C7A,#1E4D8C);
        border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);
        border:3px solid #fff;
        box-shadow:0 4px 18px rgba(42,140,122,0.5);
        display:flex;align-items:center;justify-content:center;">
        <span style="transform:rotate(45deg);font-size:20px;line-height:1">🚣</span>
      </div>`,
    iconSize: [50,50], iconAnchor: [25,50], popupAnchor: [0,-54]
  });

  const m = L.marker([LAT, LNG], { icon }).addTo(map);
  m.bindPopup(`
    <div style="font-family:'IBM Plex Sans',sans-serif;min-width:175px;padding:2px">
      <strong style="font-size:.95rem;color:#0E1B2E;display:block;margin-bottom:2px">Kan An Dour</strong>
      <em style="font-size:.78rem;color:#2A8C7A;display:block;margin-bottom:2px">Le chant de l'eau</em>
      <span style="font-size:.72rem;color:#1D3252;display:block;margin-bottom:6px;font-weight:600">Slow trip en Kayak · Ria d'Etel · Pont Calleck</span>
      <span style="font-size:.78rem;color:#6A7E96;line-height:1.8">
        📍 1 Kergarnec, 56550 Locoal-Mendon<br>
        ☎ 06 15 94 34 54<br>
        ✉ contact.kanandour@gmail.com
      </span><br>
      <a href="https://maps.google.com/?q=1+Kergarnec,+56550+Locoal-Mendon"
         target="_blank" rel="noopener"
         style="font-size:.78rem;color:#2A8C7A;font-weight:600;margin-top:8px;display:inline-block">
        📍 Itinéraire Google Maps →
      </a>
    </div>
  `, { maxWidth: 240 });
  m.openPopup();

  L.circle([LAT, LNG], {
    color:'#2A8C7A', fillColor:'#2A8C7A', fillOpacity:0.07,
    weight:1.5, dashArray:'6,4', radius:400
  }).addTo(map);
}

/* ══ ANIMATIONS REVEAL ══════════════════════════════ */
function initReveal() {
  const els = document.querySelectorAll('.r-left,.r-right,.r-card');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
  els.forEach(el => obs.observe(el));
}

/* ══ HERO ANIMATIONS ══════════════════════════════ */
function initHero() {
  setTimeout(() => {
    document.querySelectorAll('.h-anim').forEach(el => el.classList.add('visible'));
  }, 80);
}

/* ══ NAVBAR ════════════════════════════════════════ */
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const tick = () => nav.classList.toggle('solid', window.scrollY > 55);
  window.addEventListener('scroll', tick, { passive: true });
  tick();
}

/* ══ BURGER ════════════════════════════════════════ */
function initBurger() {
  const btn     = document.getElementById('burger');
  const menu    = document.getElementById('navMenu');
  const overlay = document.getElementById('mobOverlay');
  if (!btn || !menu || !overlay) return;

  const open  = () => {
    btn.classList.add('is-open'); menu.classList.add('open');
    overlay.classList.add('show'); overlay.removeAttribute('aria-hidden');
    btn.setAttribute('aria-expanded','true'); document.body.style.overflow = 'hidden';
  };
  const close = () => {
    btn.classList.remove('is-open'); menu.classList.remove('open');
    overlay.classList.remove('show'); overlay.setAttribute('aria-hidden','true');
    btn.setAttribute('aria-expanded','false'); document.body.style.overflow = '';
  };

  btn.addEventListener('click', () => btn.classList.contains('is-open') ? close() : open());
  overlay.addEventListener('click', close);
  menu.querySelectorAll('.nav-link,.nav-cta').forEach(l => l.addEventListener('click', close));
  document.addEventListener('keydown', e => e.key === 'Escape' && close());
}

/* ══ FORMULAIRE PROJET SUR MESURE ══════════════════ */
function initProjetForm() {
  const form = document.getElementById('projetForm');
  if (!form) return;

  try { emailjs.init(EMAILJS_KEY); } catch(e) {
    console.warn('[Kan An Dour] EmailJS non configuré — voir script.js');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate(form)) return;
    const btn = document.getElementById('pSubmit');
    loading(btn, true);
    try {
      await emailjs.sendForm(EMAILJS_SID, EMAILJS_TID_PROJET, form);
      toast('✅ Projet envoyé ! Je vous recontacte rapidement pour construire votre aventure.', false);
      form.reset();
    } catch(err) {
      console.error('[EmailJS]', err);
      toast('❌ Erreur d\'envoi. Contactez-moi directement à contact.kanandour@gmail.com', true);
    } finally { loading(btn, false); }
  });
}

/* ══ FORMULAIRE CONTACT ══════════════════════════ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate(form)) return;
    const btn = document.getElementById('ctSubmit');
    loading(btn, true);
    try {
      await emailjs.send(EMAILJS_SID, EMAILJS_TID_CONTACT, {
        contact_name:    form.querySelector('#cNom')?.value,
        contact_email:   form.querySelector('#cMail')?.value,
        contact_message: form.querySelector('#cMsg')?.value
      });
      toast('✅ Message envoyé ! Réponse sous 24-48h.', false);
      form.reset();
    } catch(err) {
      console.error('[EmailJS]', err);
      toast('❌ Erreur. Envoyez un e-mail direct à contact.kanandour@gmail.com', true);
    } finally { loading(btn, false); }
  });
}

/* ══ HELPERS ════════════════════════════════════════ */
function validate(form) {
  let ok = true;
  form.querySelectorAll('.f-err').forEach(el => el.textContent = '');
  form.querySelectorAll('.bad').forEach(el => el.classList.remove('bad'));

  form.querySelectorAll('[required]').forEach(f => {
    if (!f.value.trim()) { markBad(f, 'Ce champ est obligatoire.'); ok = false; }
    else if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value)) {
      markBad(f, 'E-mail invalide.'); ok = false;
    }
  });
  if (!ok) form.querySelector('.bad')?.focus();
  return ok;
}

function markBad(f, msg) {
  f.classList.add('bad');
  const err = f.closest('.bk-field')?.querySelector('.f-err');
  if (err) err.textContent = msg;
}

function loading(btn, on) {
  if (!btn) return;
  btn.classList.toggle('is-loading', on);
  btn.disabled = on;
}

let toastTimer;
function toast(msg, isError=false) {
  const el = document.getElementById('toastNotif');
  if (!el) return;
  clearTimeout(toastTimer);
  el.textContent = msg;
  el.className = 'toast-notif' + (isError ? ' t-err' : '') + ' show';
  toastTimer = setTimeout(() => el.classList.remove('show'), 5500);
}

/* ══ BACK TO TOP ════════════════════════════════════ */
function initBackTop() {
  const btn = document.getElementById('backTop');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('up', window.scrollY > 380), { passive:true });
  btn.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));
}

/* ══ SMOOTH SCROLL ══════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = document.getElementById('navbar')?.offsetHeight || 68;
      window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - offset, behavior:'smooth' });
    });
  });
}

/* ══ ANNÉE FOOTER ═══════════════════════════════════ */
function setYear() {
  const el = document.getElementById('ftYear');
  if (el) el.textContent = new Date().getFullYear();
}

/* ══ INIT GLOBAL ════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  setYear();
  buildHours();
  initNavbar();
  initBurger();
  initHero();
  initReveal();
  initProjetForm();
  initContactForm();
  initBackTop();
  initSmoothScroll();
  initMap();

  console.log('%c🎵 Kan An Dour — Le chant de l\'eau', 'color:#2A8C7A;font-size:1.1rem;font-weight:700;');
  console.log('%c→ Configurez EmailJS dans les constantes en haut de script.js', 'color:#6A7E96');
});