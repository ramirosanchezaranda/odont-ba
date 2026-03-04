const agenda = [
  'Hoy 10:00 · Recoleta',
  'Hoy 11:30 · Palermo',
  'Hoy 15:00 · Belgrano',
  'Hoy 17:30 · Recoleta'
];

const agendaSlots = document.getElementById('agendaSlots');
const slotSelect = document.getElementById('slotSelect');
agenda.forEach((slot) => {
  const div = document.createElement('div');
  div.className = 'slot';
  div.textContent = slot;
  agendaSlots.appendChild(div);

  const option = document.createElement('option');
  option.value = slot;
  option.textContent = slot;
  slotSelect.appendChild(option);
});

const validPhone = (v) => /^11\d{8}$/.test(v.replace(/\D/g, ''));

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const quickForm = document.getElementById('quickForm');
quickForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const wa = String(new FormData(quickForm).get('wa') || '').trim();
  if (!validPhone(wa)) return alert('WhatsApp inválido. Formato: 11XXXXXXXX');
  document.getElementById('turnos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

const form = document.getElementById('turnoForm');
const msg = document.getElementById('formMsg');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const nombre = String(data.get('nombre') || '').trim();
  const telefono = String(data.get('telefono') || '').trim();
  const sede = String(data.get('sede') || '');
  const servicio = String(data.get('servicio') || '');
  const slot = String(data.get('slot') || '');

  if (!nombre || nombre.length < 3) return setMsg('Nombre inválido.', false);
  if (!validPhone(telefono)) return setMsg('WhatsApp inválido (11XXXXXXXX).', false);
  if (!sede || !servicio || !slot) return setMsg('Completá sede, tratamiento y horario.', false);

  setMsg(`✅ Turno pre-validado para ${nombre}. Confirmación por WhatsApp en minutos.`, true);
  form.reset();
});

function setMsg(text, ok) {
  if (!msg) return;
  msg.textContent = text;
  msg.style.color = ok ? '#0f7a33' : '#b42318';
}
