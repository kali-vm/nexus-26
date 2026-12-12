const modal = document.getElementById('regModal');
const closeBtn = document.getElementById('closeModal');
const regForm = document.getElementById('regForm');
const trackSelect = document.getElementById('track');
const seatIndicator = document.getElementById('eventSeatStatus');
let activeEvents = [];

if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));
window.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('active');
});

// Load Active Hackathons / Events dynamically from Supabase
async function loadDynamicEvents() {
  const tracksGrid = document.getElementById('tracksGrid');
  if (!tracksGrid || typeof supabaseClient === 'undefined') return;

  const { data, error } = await supabaseClient
    .from('events')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: true });

  if (error || !data || data.length === 0) {
    tracksGrid.innerHTML = `<div class="card" style="grid-column: 1/-1; text-align: center;">No active hackathons or events right now. Check back soon!</div>`;
    return;
  }

  activeEvents = data;

  tracksGrid.innerHTML = data.map((ev, idx) => `
    <div class="card ${idx % 2 === 0 ? 'green-tint' : 'blue-tint'}">
      <span class="track-pill ${idx % 2 === 0 ? 'pill-green' : 'pill-blue'}">${ev.tag}</span>
      <h3>${ev.title}</h3>
      <p style="margin-bottom: 18px;">${ev.description}</p>
      <button class="btn" style="width: 100%;" onclick="openEventModal('${ev.id}')">Register for Event →</button>
    </div>
  `).join('');

  if (trackSelect) {
    trackSelect.innerHTML = data.map(ev => `<option value="${ev.id}">${ev.title}</option>`).join('');
  }
}

// Open Modal & Pre-fill Logged-In Student Details + Show Specific Event Seats
window.openEventModal = async function (eventId) {
  const student = JSON.parse(sessionStorage.getItem('eventpro_student'));
  if (!student) {
    showToast('Please log in with your Student Unique ID first.', 'info');
    setTimeout(() => { window.location.href = 'student.html'; }, 1000);
    return;
  }

  document.getElementById('fullName').value = student.name;
  document.getElementById('email').value = student.email;
  document.getElementById('college').value = student.college;

  if (eventId && trackSelect) trackSelect.value = eventId;
  modal.classList.add('active');
  await updateSelectedEventSeats();
};

// Calculate Remaining Seats ONLY for the Selected Event
async function updateSelectedEventSeats() {
  if (!trackSelect || !seatIndicator) return;
  const selectedId = trackSelect.value;
  const ev = activeEvents.find(e => e.id === selectedId);
  if (!ev) return;

  seatIndicator.textContent = 'Checking seats for ' + ev.title + '...';

  const { count } = await supabaseClient
    .from('registrations')
    .select('*', { count: 'exact', head: true })
    .eq('track', ev.title)
    .neq('status', 'rejected');

  const remaining = Math.max(0, ev.total_seats - (count || 0));
  seatIndicator.innerHTML = remaining > 0
    ? `<span style="color: var(--accent-green); font-weight: 700;">● ${remaining} of ${ev.total_seats} seats available</span> for ${ev.title}`
    : `<span style="color: var(--admin-red); font-weight: 700;">✕ Event Full (0 seats left)</span>`;

  const submitBtn = regForm.querySelector('button[type="submit"]');
  submitBtn.disabled = remaining === 0;
  submitBtn.textContent = remaining === 0 ? 'Event Full' : 'Submit Registration Request →';
}

if (trackSelect) {
  trackSelect.addEventListener('change', updateSelectedEventSeats);
}

// Submit Registration Request (Starts as 'pending' until Admin Approves)
if (regForm) {
  regForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const student = JSON.parse(sessionStorage.getItem('eventpro_student'));
    if (!student) return (window.location.href = 'student.html');

    const ev = activeEvents.find(item => item.id === trackSelect.value);
    if (!ev) return;

    const submitBtn = regForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting Request...';

    const { data: existing } = await supabaseClient
      .from('registrations')
      .select('id, status')
      .eq('student_id', student.student_id)
      .eq('track', ev.title)
      .neq('status', 'rejected')
      .limit(1);

    if (existing && existing.length > 0) {
      showToast(`Already applied for ${ev.title} (${existing[0].id}). Redirecting...`, 'info');
      setTimeout(() => { window.location.href = 'student.html'; }, 1200);
      return;
    }

    const participant = {
      id: 'EP26-' + Math.floor(1000 + Math.random() * 9000),
      student_id: student.student_id,
      event_id: ev.id,
      name: student.name,
      email: student.email,
      college: student.college,
      track: ev.title,
      status: 'pending',
      checked_in: false
    };

    const { error } = await supabaseClient.from('registrations').insert([participant]);
    if (error) {
      showToast('Error: ' + error.message, 'error');
      submitBtn.disabled = false;
      return;
    }

    showToast('Request submitted! Track approval in Student Portal.', 'success');
    setTimeout(() => { window.location.href = 'student.html'; }, 1100);
  });
}

loadDynamicEvents();