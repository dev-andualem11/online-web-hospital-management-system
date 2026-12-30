// Queue management: emergency priority, call next and now-serving board
function queue() {
  const patient = control({ name: 'patient', options: () => people('patients') });
  const department = control({ name: 'department', options: DEPARTMENTS });
  const urgent = el('input', { type: 'checkbox' });
  const board = el('div', { className: 'grid' });
  const list = el('div');

  const todays = () => load('queue')
    .filter(q => q.date === today)
    .sort((a, b) => (b.urgent ? 1 : 0) - (a.urgent ? 1 : 0) || a.id - b.id);

  function setStatus(id, status) {
    save('queue', load('queue').map(q => q.id === id ? { ...q, status } : q));
    render();
  }

  function callNext() {
    if (!department.value) return alert('Choose a department first.');
    const next = todays().find(q => q.status === 'WAITING' && q.department === department.value);
    if (!next) return alert('Nobody is waiting in this department.');
    setStatus(next.id, 'SERVING');
  }

  function actions(q) {
    if (q.status === 'WAITING') {
      return [
        button('Call', () => setStatus(q.id, 'SERVING')),
        button('Skip', () => setStatus(q.id, 'SKIPPED'), 'alt')
      ];
    }
    if (q.status === 'SERVING') return [button('Complete', () => setStatus(q.id, 'COMPLETED'))];
    if (q.status === 'SKIPPED') return [button('Return', () => setStatus(q.id, 'WAITING'))];
    return '';
  }

  function render() {
    const all = todays();
    board.replaceChildren(...all.filter(q => q.status === 'SERVING').map(q =>
      el('div', { className: 'card stat' },
        el('b', { textContent: q.number }),
        `Now serving: ${q.department}`)));
    list.replaceChildren(table(
      ['No.', 'Patient', 'Department', 'Priority', 'Status', 'Actions'],
      all.map(q => [String(q.number), patientName(q.patient), q.department,
        q.urgent ? 'Emergency' : 'Normal', q.status, actions(q)])));
  }

  const form = el('form', { className: 'card' },
    el('div', { className: 'grid' },
      el('label', {}, 'Patient', patient),
      el('label', {}, 'Department', department)),
    el('label', { className: 'check' }, urgent, 'Emergency priority'),
    el('button', { className: 'btn', textContent: 'Add to queue' }),
    button('Call next', callNext, 'alt'));

  form.onsubmit = e => {
    e.preventDefault();
    const all = load('queue');
    const waiting = all.some(q => q.date === today && q.patient === patient.value &&
      ['WAITING', 'SERVING'].includes(q.status));
    if (waiting) return alert('This patient is already in the queue.');
    const same = all.filter(q => q.date === today && q.department === department.value);
    all.push({
      id: nextId(all),
      number: same.length + 1,
      patient: patient.value,
      department: department.value,
      urgent: urgent.checked,
      date: today,
      status: 'WAITING'
    });
    save('queue', all);
    form.reset();
    render();
  };

  app.append(el('h1', { textContent: 'Queue Management' }), form, board, list);
  render();
}
