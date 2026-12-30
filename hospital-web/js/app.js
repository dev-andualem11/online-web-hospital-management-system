// Front-end demo: data stays in this browser. The login is NOT real security.
let page = 'dashboard';
let app;
const load = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { alert('The browser could not save the data.'); } };
const nextId = list => list.reduce((m, x) => Math.max(m, x.id), 0) + 1;
const now = new Date();
const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const DEPARTMENTS = ['General Medicine', 'Pediatrics', 'Surgery', 'Gynecology', 'Emergency'];
const fullName = p => p ? `${p.first} ${p.father}` : 'Unknown';
const patientName = id => fullName(load('patients').find(p => p.id === +id));
const doctorName = id => fullName(load('doctors').find(d => d.id === +id));
const people = k => load(k).map(p => [p.id, `${p.id} - ${fullName(p)}`]);

function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
}
const button = (text, onclick, extra = '') => el('button', { type: 'button', className: 'btn ' + extra, textContent: text, onclick });

function control(f) {
  if (!f.options) return el('input', { name: f.name, type: f.type || 'text', required: !f.optional, maxLength: 100 });
  const s = el('select', { name: f.name, required: !f.optional }, new Option('Choose', ''));
  const options = typeof f.options === 'function' ? f.options() : f.options;
  options.forEach(o => s.append(Array.isArray(o) ? new Option(o[1], o[0]) : new Option(o, o)));
  return s;
}

function table(heads, rows) {
  return el('div', { className: 'card scroll' }, el('table', {},
    el('thead', {}, el('tr', {}, ...heads.map(h => el('th', { textContent: h })))),
    el('tbody', {}, ...rows.map(r => el('tr', {}, ...r.map(c => el('td', {}, ['PENDING','APPROVED','COMPLETED','CANCELLED','WAITING','SERVING','SKIPPED'].includes(c)
      ? el('span', { className: 'badge ' + c.toLowerCase(), textContent: c }) : el('span', {}, ...[].concat(c)))))))));
}

// One reusable add, search, edit and delete screen
function crud({ key, title, fields, columns, check, inUse, filter, actions }) {
  const error = el('p', { className: 'error' });
  const search = el('input', { placeholder: 'Search...' });
  const list = el('div');
  let editing = 0;
  const form = el('form', { className: 'card' },
    el('div', { className: 'grid' }, ...fields.map(f => el('label', {}, f.label, control(f)))),
    error, el('button', { className: 'btn', textContent: 'Save' }), el('button', { className: 'btn alt', type: 'reset', textContent: 'Clear' }));

  function render() {
    const s = search.value.toLowerCase();
    const rows = load(key).filter(item => !filter || filter(item)).map(item => [item.id, ...columns.map(c => String(c[1](item)))].map(String).concat([item]))
      .filter(r => r.slice(0, -1).join(' ').toLowerCase().includes(s))
      .map(r => {
        const item = r.pop();
        return [...r, [
          ...(actions ? actions(item, render) : []),
          button('Edit', () => { editing = item.id; fields.forEach(f => form.elements[f.name].value = item[f.name] ?? ''); form.scrollIntoView(); }),
          button('Delete', () => {
            if (inUse && inUse(item.id)) return alert('This record is linked to other records.');
            if (!confirm('Delete this record?')) return;
            save(key, load(key).filter(x => x.id !== item.id)); form.reset(); render();
          }, 'alt')]];
      });
    list.replaceChildren(table(['ID', ...columns.map(c => c[0]), 'Actions'], rows));
  }

  form.onreset = () => { editing = 0; error.textContent = ''; };
  form.onsubmit = e => {
    e.preventDefault();
    const item = {};
    fields.forEach(f => item[f.name] = form.elements[f.name].value.trim());
    const all = load(key);
    const missing = fields.some(f => !f.optional && !item[f.name]);
    const problem = missing ? 'Fill in all required fields.' : check(item, all.filter(x => x.id !== editing));
    if (problem) return error.textContent = problem;
    if (editing) Object.assign(all.find(x => x.id === editing) || {}, item);
    else all.push({ id: nextId(all), ...item });
    save(key, all); form.reset(); render();
  };
  search.oninput = render;
  app.onchange = e => { if (e.target.dataset.filter) render(); };
  app.append(el('h1', { textContent: title }), form, search, list);
  render();
}

const phoneOk = v => /^(\+251|0)[79]\d{8}$/.test(v);
const usedBy = field => id => ['appointments', 'records'].some(k => load(k).some(a => +a[field] === id)) || (field === 'patient' && load('queue').some(q => +q.patient === id));

function doctors() {
  crud({ key: 'doctors', title: 'Doctors', inUse: usedBy('doctor'),
    fields: [{ name: 'first', label: 'First name' }, { name: 'father', label: 'Father name' },
      { name: 'department', label: 'Department', options: DEPARTMENTS }, { name: 'phone', label: 'Phone' }],
    columns: [['Name', fullName], ['Department', d => d.department], ['Phone', d => d.phone]],
    check: d => phoneOk(d.phone) ? '' : 'Enter a valid Ethiopian phone number.' });
}
// Medical records
function records() {
  crud({ key: 'records', title: 'Medical Records',
    fields: [
      { name: 'patient', label: 'Patient', options: () => people('patients') },
      { name: 'doctor', label: 'Doctor', options: () => people('doctors') },
      { name: 'date', label: 'Visit date', type: 'date' },
      { name: 'diagnosis', label: 'Diagnosis' },
      { name: 'treatment', label: 'Treatment' },
      { name: 'notes', label: 'Notes', optional: true }
    ],
    columns: [
      ['Patient', r => patientName(r.patient)],
      ['Doctor', r => doctorName(r.doctor)],
      ['Date', r => r.date],
      ['Diagnosis', r => r.diagnosis],
      ['Treatment', r => r.treatment]
    ],
    check: r => r.date > today ? 'Visit date cannot be in the future.' : '' });
}

// Count items by a property and draw simple bars
function chart(title, items, names, pick) {
  const max = Math.max(1, ...names.map(n => items.filter(i => pick(i) === n).length));
  const bars = names.map(name => {
    const count = items.filter(i => pick(i) === name).length;
    const fill = el('div', { className: 'fill' });
    fill.style.width = (count / max * 100) + '%';
    return el('div', { className: 'bar' },
      el('span', { textContent: name }),
      el('div', { className: 'track' }, fill),
      el('b', { textContent: count }));
  });
  return el('div', { className: 'card' }, el('h3', { textContent: title }), ...bars);
}

function dashboard() {
  const q = load('queue').filter(x => x.date === today);
  const appts = load('appointments');
  const stats = [
    ['Patients', load('patients').length],
    ['Doctors', load('doctors').length],
    ["Today's appointments", appts.filter(a => a.date === today).length],
    ['Waiting', q.filter(x => x.status === 'WAITING').length]
  ];
  const upcoming = appts
    .filter(a => a.date >= today && ['PENDING', 'APPROVED'].includes(a.status))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    .slice(0, 5)
    .map(a => [patientName(a.patient), doctorName(a.doctor), a.date, a.time, a.status]);
  app.append(
    el('h1', { textContent: 'Dashboard' }),
    el('div', { className: 'grid' }, ...stats.map(([name, n]) =>
      el('div', { className: 'card stat' }, el('b', { textContent: n }), name))),
    el('h3', { textContent: 'Upcoming appointments' }),
    table(['Patient', 'Doctor', 'Date', 'Time', 'Status'], upcoming));
}

// CSV export. A leading apostrophe stops spreadsheet formulas.
function exportCsv(key) {
  const data = load(key);
  if (!data.length) return alert('There is nothing to export.');
  const heads = Object.keys(data[0]);
  const cell = v => '"' + String(v ?? '').replace(/^[=+\-@]/, "'$&").replace(/"/g, '""') + '"';
  const lines = [heads.join(','), ...data.map(r => heads.map(h => cell(r[h])).join(','))];
  const link = el('a', {
    href: URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' })),
    download: key + '.csv'
  });
  link.click();
  URL.revokeObjectURL(link.href);
}

function reports() {
  const statuses = ['PENDING', 'APPROVED', 'COMPLETED', 'CANCELLED'];
  app.append(
    el('h1', { textContent: 'Reports' }),
    chart('Doctors by department', load('doctors'), DEPARTMENTS, d => d.department),
    chart('Appointments by status', load('appointments'), statuses, a => a.status),
    chart('Patients by gender', load('patients'), ['Male', 'Female'], p => p.gender),
    el('div', { className: 'card' },
      el('h3', { textContent: 'Export data' }),
      ...['patients', 'doctors', 'appointments', 'records'].map(k => button('Export ' + k, () => exportCsv(k))),
      button('Print report', () => window.print(), 'alt')));
}

const views = {
  dashboard, doctors, records, reports,
  patients: () => patients(),
  appointments: () => appointments(),
  queue: () => queue(),
  help: () => {}
};
const $ = id => document.getElementById(id);

// Show the login screen or the chosen view
function route() {
  const logged = sessionStorage.getItem('user');
  if (!logged && !$('loginScreen')) return location.replace('index.html');
  if ($('loginScreen')) $('loginScreen').hidden = !!logged;
  $('shell').hidden = !logged;
  if (!logged) return;
  const name = document.body.dataset.page || location.hash.slice(1);
  page = Object.hasOwn(views, name) ? name : 'dashboard';
  document.querySelectorAll('.view').forEach(v => v.hidden = v.id !== 'view-' + page);
  document.querySelectorAll('[data-link]').forEach(a => a.classList.toggle('active', a.dataset.link === page));
  app = document.querySelector('#view-' + page + ' .content');
  if (page !== 'help') app.replaceChildren();
  views[page]();
}

if ($('loginForm')) {
  $('loginForm').addEventListener('submit', e => {
    e.preventDefault();
    if ($('username').value.trim() !== 'andualem' || $('password').value !== 'endy123') {
      $('loginError').textContent = 'Wrong username or password.';
      return;
    }
    sessionStorage.setItem('user', 'andualem');
    e.target.reset();
    $('loginError').textContent = '';
    route();
  });
  $('showPassword').addEventListener('change', e => {
    $('password').type = e.target.checked ? 'text' : 'password';
  });
}
$('logout').addEventListener('click', () => {
  sessionStorage.removeItem('user');
  location.href = 'index.html';
});
$('theme').addEventListener('click', () => document.body.classList.toggle('dark'));
$('today').textContent = new Date().toDateString();
window.addEventListener('hashchange', route);
