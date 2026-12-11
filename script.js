(() => {
  'use strict';

  // Salon WhatsApp number (international format, no + or spaces)
  const WHATSAPP_NUMBER = '212694136313';

  const SERVICES = [
    { id: 'coupe',   name: 'Coupe homme',        min: 30, price: 50 },
    { id: 'degrade', name: 'Dégradé + finitions',min: 45, price: 70 },
    { id: 'barbe',   name: 'Barbe et contours',  min: 30, price: 40 },
    { id: 'combo',   name: 'Coupe + barbe',      min: 60, price: 100 },
    { id: 'enfant',  name: 'Coupe enfant',       min: 30, price: 40 }
  ];

  // 0 = Sunday ... 6 = Saturday. Closed Sunday and Monday.
  const OPEN_DAYS = [2, 3, 4, 5, 6];
  const OPEN_FROM = 10 * 60;   // 10:00
  const LAST_START = 19 * 60 + 30; // last slot starts 19:30
  const STEP = 30;

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const pad = (n) => String(n).padStart(2, '0');
  const hhmm = (m) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  const byId = Object.fromEntries(SERVICES.map((s) => [s.id, s]));
  const MAD = (n) => `${n} MAD`;

  const state = { service: null, date: '', time: '' };

  const now = new Date();
  const todayISO = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  const parseDate = (iso) => new Date(iso + 'T12:00:00');
  const longDate = (iso) => parseDate(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const isOpenDay = (iso) => OPEN_DAYS.includes(parseDate(iso).getDay());

  /* Pretend some slots are already taken. Stable for a given date so the demo feels real. */
  function isTaken(iso, minutes) {
    let h = 7;
    const s = iso + hhmm(minutes);
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h % 100 < 28;
  }

  /* ---------- render ---------- */
  function renderServices() {
    $('#services').innerHTML = SERVICES.map((s) => `
      <div class="service">
        <input type="radio" name="service" id="svc-${s.id}" value="${s.id}">
        <label for="svc-${s.id}"><b>${s.name}</b><small>${s.min} min</small><span class="p">${MAD(s.price)}</span></label>
      </div>`).join('');
    $('#price-list').innerHTML = SERVICES.map((s) =>
      `<li><b>${s.name}</b><span>${s.min} min</span><span class="pr">${MAD(s.price)}</span></li>`).join('');
  }

  function renderSlots() {
    const box = $('#slots');
    const hint = $('#slots-hint');
    state.time = '';

    if (!state.date) {
      box.innerHTML = '';
      hint.textContent = 'Choisis d\'abord une date pour voir les heures libres.';
      return updateSummary();
    }
    if (!isOpenDay(state.date)) {
      box.innerHTML = '';
      hint.textContent = 'Le salon est fermé le dimanche et le lundi. Choisis un autre jour.';
      return updateSummary();
    }

    const isToday = state.date === todayISO;
    const nowMin = now.getHours() * 60 + now.getMinutes() + 30; // 30 min notice
    const slots = [];
    for (let m = OPEN_FROM; m <= LAST_START; m += STEP) {
      const unavailable = (isToday && m < nowMin) || isTaken(state.date, m);
      slots.push({ m, unavailable });
    }
    box.innerHTML = slots.map(({ m, unavailable }) => `
      <div class="slot">
        <input type="radio" name="time" id="t-${m}" value="${hhmm(m)}" ${unavailable ? 'disabled' : ''}>
        <label for="t-${m}">${hhmm(m)}</label>
      </div>`).join('');

    const free = slots.filter((s) => !s.unavailable).length;
    hint.textContent = free
      ? `${free} créneau${free > 1 ? 'x' : ''} libre${free > 1 ? 's' : ''} ce jour-là.`
      : 'Plus de place ce jour-là. Essaie le lendemain.';
    updateSummary();
  }

  function updateSummary() {
    const s = state.service ? byId[state.service] : null;
    $('#s-service').textContent = s ? s.name : 'À choisir';
    $('#s-duration').textContent = s ? `${s.min} min` : '–';
    $('#s-price').textContent = s ? MAD(s.price) : '–';
    $('#s-date').textContent = state.date && isOpenDay(state.date) ? longDate(state.date) : 'À choisir';
    $('#s-time').textContent = state.time || 'À choisir';
  }

  function dateHint() {
    const el = $('#date-hint');
    if (!state.date) { el.textContent = 'Ouvert du mardi au samedi.'; return; }
    el.textContent = isOpenDay(state.date) ? longDate(state.date) : 'Fermé ce jour-là.';
  }

  /* ---------- events ---------- */
  $('#services').addEventListener('change', (e) => {
    if (e.target.name === 'service') { state.service = e.target.value; updateSummary(); }
  });

  const dateInput = $('#date');
  dateInput.min = todayISO;
  dateInput.addEventListener('change', () => {
    state.date = dateInput.value < todayISO ? '' : dateInput.value;
    if (dateInput.value && dateInput.value < todayISO) dateInput.value = '';
    dateInput.removeAttribute('aria-invalid');
    dateHint();
    renderSlots();
  });

  $('#slots').addEventListener('change', (e) => {
    if (e.target.name === 'time') { state.time = e.target.value; updateSummary(); }
  });

  function ref() {
    const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    return 'FS-' + Array.from({ length: 5 }, () => a[Math.floor(Math.random() * a.length)]).join('');
  }

  $('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const err = $('#error');
    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.trim();
    const note = form.elements.note.value.trim();
    $$('[aria-invalid]', form).forEach((el) => el.removeAttribute('aria-invalid'));

    let msg = '', focus = null;
    if (!state.service) { msg = 'Choisis un service (étape 1).'; focus = $('#services input'); }
    else if (!state.date || !isOpenDay(state.date)) { msg = 'Choisis un jour d\'ouverture, du mardi au samedi (étape 2).'; focus = dateInput; dateInput.setAttribute('aria-invalid', 'true'); }
    else if (!state.time) { msg = 'Choisis une heure libre (étape 3).'; focus = $('#slots input:not(:disabled)'); }
    else if (name.length < 2) { msg = 'Écris ton prénom et ton nom (étape 4).'; focus = form.elements.name; form.elements.name.setAttribute('aria-invalid', 'true'); }
    else if (phone.replace(/\D/g, '').length < 9) { msg = 'Écris un numéro de téléphone valide, au moins 9 chiffres (étape 4).'; focus = form.elements.phone; form.elements.phone.setAttribute('aria-invalid', 'true'); }

    if (msg) { err.textContent = msg; err.hidden = false; if (focus) focus.focus(); return; }
    err.hidden = true;

    const s = byId[state.service];
    const booking = { ref: ref(), service: s.name, price: s.price, min: s.min, date: state.date, time: state.time, name, phone, note };

    try {
      const all = JSON.parse(localStorage.getItem('fs-bookings') || '[]');
      all.push(booking);
      localStorage.setItem('fs-bookings', JSON.stringify(all));
    } catch (x) {}

    showConfirmation(booking);
  });

  function showConfirmation(b) {
    const first = b.name.split(' ')[0];
    $('#confirm-text').textContent = `${first}, démonstration de réservation : ${b.service.toLowerCase()}, le ${longDate(b.date)} à ${b.time}. Total fictif : ${MAD(b.price)}.`;
    $('#confirm-ref').textContent = b.ref;

    const text = `Bonjour, je viens de tester la démo Fade Studio. Message de test, aucune réservation réelle : ${b.ref} — ${b.service}, ${longDate(b.date)} à ${b.time}.`;
    $('#wa').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    $('#ics').onclick = () => downloadICS(b);

    $('.booking-grid').hidden = true;
    $('.booking-head').hidden = true;
    const box = $('#confirm');
    box.hidden = false;
    box.focus();
    box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  }

  function downloadICS(b) {
    const [y, mo, d] = b.date.split('-').map(Number);
    const [h, mi] = b.time.split(':').map(Number);
    const start = new Date(y, mo - 1, d, h, mi);
    const end = new Date(start.getTime() + b.min * 60000);
    const f = (dt) => `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(dt.getHours())}${pad(dt.getMinutes())}00`;
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Fade Studio//Concept//FR', 'BEGIN:VEVENT',
      `UID:${b.ref}@fade-studio.example`, `DTSTAMP:${f(new Date())}`,
      `DTSTART:${f(start)}`, `DTEND:${f(end)}`,
      `SUMMARY:Fade Studio - ${b.service}`, `DESCRIPTION:Référence ${b.ref}`, 'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `fade-studio-${b.ref}.ics` });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  $('#again').addEventListener('click', () => {
    $('#form').reset();
    Object.assign(state, { service: null, date: '', time: '' });
    $('#confirm').hidden = true;
    $('.booking-grid').hidden = false;
    $('.booking-head').hidden = false;
    dateHint(); renderSlots();
    $('#booking').scrollIntoView({ behavior: 'auto' });
  });

  renderServices();
  dateHint();
  renderSlots();
})();
