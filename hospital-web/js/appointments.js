// Appointment management: filters and quick status buttons
const STATUSES = ['PENDING', 'APPROVED', 'COMPLETED', 'CANCELLED'];

function changeStatus(id, status, render) {
  save('appointments', load('appointments').map(a => a.id === id ? { ...a, status } : a));
  render();
}

function quickActions(a, render) {
  const list = [];
  if (a.status === 'PENDING') {
    list.push(button('Approve', () => changeStatus(a.id, 'APPROVED', render)));
  }
  if (a.status === 'APPROVED') {
    list.push(button('Complete', () => changeStatus(a.id, 'COMPLETED', render)));
  }
  if (a.status === 'PENDING' || a.status === 'APPROVED') {
    list.push(button('Cancel', () => changeStatus(a.id, 'CANCELLED', render), 'alt'));
  }
  return list;
}

function appointments() {
  const date = el('input', { type: 'date' });
  const status = control({ name: 'status', options: STATUSES, optional: true });
  date.dataset.filter = status.dataset.filter = 'yes';
  app.append(el('div', { className: 'grid filter' },
    el('label', {}, 'Filter by date', date),
    el('label', {}, 'Filter by status', status)));
  crud({
    key: 'appointments',
    title: 'Appointment Management',
    filter: a => (!date.value || a.date === date.value) && (!status.value || a.status === status.value),
    actions: quickActions,
    fields: [
      { name: 'patient', label: 'Patient', options: () => people('patients') },
      { name: 'doctor', label: 'Doctor', options: () => people('doctors') },
      { name: 'date', label: 'Date', type: 'date' },
      { name: 'time', label: 'Time', type: 'time' },
      { name: 'reason', label: 'Reason' },
      { name: 'status', label: 'Status', options: STATUSES }
    ],
    columns: [
      ['Patient', a => patientName(a.patient)],
      ['Doctor', a => doctorName(a.doctor)],
      ['Date', a => a.date],
      ['Time', a => a.time],
      ['Status', a => a.status]
    ],
    check: (a, others) => {
      if (a.status === 'PENDING' && a.date < today) return 'A pending appointment cannot be in the past.';
      const clash = others.some(o => o.status !== 'CANCELLED' &&
        o.doctor === a.doctor && o.date === a.date && o.time === a.time);
      return clash && a.status !== 'CANCELLED' ? 'This doctor is already booked at that time.' : '';
    }
  });
}
