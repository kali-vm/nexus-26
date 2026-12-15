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

// Load Inter-College Hackathons / Events dynamically from Supabase
async function loadDynamicEvents() {
  const tracksGrid = document.getElementById('tracksGrid');
  if (!tracksGrid || typeof supabaseClient === 'undefined') return;

  const { data: events, error } = await supabaseClient
    .from('events')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: true });

  if (error || !events || events.length === 0) {
    tracksGrid.innerHTML = `<div class="card" style="grid-column: 1/-1; text-align: center;">No active inter-college hackathons right now. Check back soon!</div>`;
    return;
  }

  // Fetch non-rejected registrations to compute real-time remaining seats per event
  const { data: regs } = await supabaseClient
    .from('registrations')
    .select('track, status')
    .neq('status', 'rejected');

  activeEvents = events;

  tracksGrid.innerHTML = events.map((ev, idx) => {
    const used = (regs || []).filter(r => r.track === ev.title).length;
    const remaining = Math.max(0, ev.total_seats - used);

    return `
      <div class="card ${idx % 2 === 0 ? 'green-tint' : 'blue-tint'}" style="display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 12px;">
            <span class="track-pill ${idx % 2 === 0 ? 'pill-green' : 'pill-blue'}" style="margin-bottom: 0;">${ev.tag}</span>
            <span style="font-size: 0.78rem; font-weight: 800; color: #047857; background: rgba(16,185,129,0.14); padding: 4px 10px; border-radius: 99px;">
              🏆 ${ev.prize_pool}
            </span>
          </div>

          <div style="font-size: 0.82rem; font-weight: 700; color: var(--accent-blue); margin-bottom: 4px;">
            🏛 ${ev.host_college}
          </div>
          <h3 style="margin-bottom: 8px;">${ev.title}</h3>
          <p style="margin-bottom: 14px;">${ev.description}</p>

          <div style="background: rgba(255,255,255,0.75); border: 1px solid rgba(15,23,42,0.08); border-radius: 12px; padding: 10px 12px; font-size: 0.82rem; margin-bottom: 16px; display: grid; gap: 4px;">
            <div><strong>📅 Date:</strong> ${ev.event_date || 'TBA'} • <strong>📍 Venue:</strong> ${ev.venue || 'TBA'}</div>
            <div>
              <strong>💺 Seats:</strong>
              <span style="color: ${remaining > 0 ? 'var(--accent-green)' : 'var(--admin-red)'}; font-weight: 800;">
                ${remaining} / ${ev.total_seats} available
              </span>
            </div>
          </div>
        </div>

        <div style="display: grid; gap: 8px;">
          <button class="btn" style="width: 100%;" onclick="openEventModal('${ev.id}')" ${remaining === 0 ? 'disabled' : ''}>
            ${remaining === 0 ? 'Seats Full' : 'Register Now →'}
          </button>
          <a href="student.html?schedule=${ev.id}" class="btn btn-ghost" style="width: 100%; font-size: 0.85rem; padding: 9px 14px;">
            🔒 Login to View Schedule
          </a>
        </div>
      </div>
    `;
  }).join('');

  if (trackSelect) {
    trackSelect.innerHTML = events.map(ev => `<option value="${ev.id}">${ev.title} (${ev.host_college})</option>`).join('');
  }
}

// Open Registration Modal & Pre-fill Logged-In Student Details
window.openEventModal = async function (eventId) {
  const student = JSON.parse(sessionStorage.getItem('eventpro_student'));
  if (!student) {
    showToast('Please log in with your Student Register Number first.', 'info');
    setTimeout(() => { window.location.href = 'student.html'; }, 900);
    return;
  }

  document.getElementById('fullName').value = student.name;
  document.getElementById('email').value = student.email;
  document.getElementById('college').value = student.college;

  if (eventId && trackSelect) trackSelect.value = eventId;
  modal.classList.add('active');
  await updateSelectedEventSeats();
};

// Calculate Remaining Seats & Prize Info ONLY for Selected Event
async function updateSelectedEventSeats() {
  if (!trackSelect || !seatIndicator) return;
  const selectedId = trackSelect.value;
  const ev = activeEvents.find(e => e.id === selectedId);
  if (!ev) return;

  seatIndicator.textContent = 'Checking live seats for ' + ev.title + '...';

  const { count } = await supabaseClient
    .from('registrations')
    .select('*', { count: 'exact', head: true })
    .eq('track', ev.title)
    .neq('status', 'rejected');

  const remaining = Math.max(0, ev.total_seats - (count || 0));
  seatIndicator.innerHTML = `
    <div><strong>Host:</strong> ${ev.host_college} • <strong>Prize:</strong> ${ev.prize_pool}</div>
    <div style="margin-top: 4px;">
      ${remaining > 0
        ? `<span style="color: var(--accent-green); font-weight: 700;">● ${remaining} of${ev.total_seats} seats available</span>`
        : `<span style="color: var(--admin-red); font-weight: 700;">✕ Event Full (0 seats left)</span>`}
    </div>
  `;

  const submitBtn = regForm.querySelector('button[type="submit"]');
  submitBtn.disabled = remaining === 0;
  submitBtn.textContent = remaining === 0 ? 'Event Full' : 'Submit Registration Request →';
}

if (trackSelect) {
  trackSelect.addEventListener('change', updateSelectedEventSeats);
}

// Submit Registration Request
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
      setTimeout(() => { window.location.href = 'student.html'; }, 1100);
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

    showToast('Request submitted! View schedule & status in Student Portal.', 'success');
    setTimeout(() => { window.location.href = 'student.html'; }, 1000);
  });
}

loadDynamicEvents();
