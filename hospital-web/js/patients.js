// Patient management: age, gender filter and patient history
function age(birth) {
  const born = new Date(birth);
  let years = now.getFullYear() - born.getFullYear();
  const before = now.getMonth() < born.getMonth() ||
    (now.getMonth() === born.getMonth() && now.getDate() < born.getDate());
  return before ? years - 1 : years;
}

function history(patient) {
  const visits = load('appointments').filter(a => +a.patient === patient.id);
  const records = load('records').filter(r => +r.patient === patient.id);
  const box = el('dialog', { className: 'card' },
    el('h2', { textContent: fullName(patient) }),
    el('p', { textContent: `Age ${age(patient.birth)}, ${patient.gender}, ${patient.phone}` }),
    el('h3', { textContent: 'Appointments' }),
    table(['Date', 'Doctor', 'Status'], visits.map(a => [a.date, doctorName(a.doctor), a.status])),
    el('h3', { textContent: 'Medical records' }),
    table(['Date', 'Diagnosis', 'Treatment'], records.map(r => [r.date, r.diagnosis, r.treatment])));
  box.append(button('Close', () => box.remove()));
  document.body.append(box);
  box.showModal();
}

function patients() {
  const gender = control({ name: 'gender', options: ['Male', 'Female'], optional: true });
  gender.dataset.filter = 'yes';
  app.append(el('label', { className: 'filter' }, 'Filter by gender', gender));
  crud({
    key: 'patients',
    title: 'Patient Management',
    inUse: usedBy('patient'),
    filter: p => !gender.value || p.gender === gender.value,
    actions: p => [button('History', () => history(p))],
    fields: [
      { name: 'first', label: 'First name' },
      { name: 'father', label: 'Father name' },
      { name: 'grandfather', label: 'Grandfather name', optional: true },
      { name: 'gender', label: 'Gender', options: ['Male', 'Female'] },
      { name: 'birth', label: 'Birth date', type: 'date' },
      { name: 'phone', label: 'Phone' },
      { name: 'address', label: 'Address', optional: true }
    ],
    columns: [
      ['Name', fullName],
      ['Gender', p => p.gender],
      ['Age', p => age(p.birth)],
      ['Phone', p => p.phone]
    ],
    check: (p, others) => {
      if (p.birth > today) return 'Birth date cannot be in the future.';
      if (!phoneOk(p.phone)) return 'Enter a valid Ethiopian phone number.';
      const twin = others.some(o => o.phone === p.phone && o.first === p.first && o.father === p.father);
      return twin ? 'This patient is already registered.' : '';
    }
  });
}
