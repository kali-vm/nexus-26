// Modal Controls
const modal = document.getElementById('regModal');
const openBtns = document.querySelectorAll('.open-modal');
const closeBtn = document.getElementById('closeModal');
const regForm = document.getElementById('regForm');

openBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    modal.classList.add('active');
  });
});

closeBtn.addEventListener('click', () => modal.classList.remove('active'));
window.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('active');
});

// Live Remaining Seat Counter (500 Total Capacity)
async function updateLiveSeatCount() {
  const badge = document.querySelector('.badge');
  if (!badge || typeof supabaseClient === 'undefined') return;

  const { count, error } = await supabaseClient
    .from('registrations')
    .select('*', { count: 'exact', head: true });

  if (!error && typeof count === 'number') {
    const remaining = Math.max(0, 500 - count);
    badge.innerHTML = `<span class="pulse-dot"></span> Registrations Open • ${remaining} Seats Left`;
  }
}
updateLiveSeatCount();

// Handle Form Submission with Duplicate Check & Supabase Insert
regForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const submitBtn = regForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Checking Availability...';
  submitBtn.disabled = true;

  const email = document.getElementById('email').value.trim().toLowerCase();
  const track = document.getElementById('track').value;

  const { data: existing } = await supabaseClient
    .from('registrations')
    .select('*')
    .ilike('email', email)
    .eq('track', track)
    .limit(1);

  if (existing && existing.length > 0) {
    localStorage.setItem('nexus_active_ticket', JSON.stringify(existing[0]));
    showToast(`Already registered for ${track} (${existing[0].id}). Opening your pass...`, 'info');
    setTimeout(() => {
      window.location.href = 'pass.html';
    }, 1200);
    return;
  }

  submitBtn.textContent = 'Generating Pass...';

  const participant = {
    id: 'NX26-' + Math.floor(1000 + Math.random() * 9000),
    name: document.getElementById('fullName').value.trim(),
    email: email,
    college: document.getElementById('college').value.trim(),
    track: track,
    checked_in: false
  };

  const { error } = await supabaseClient
    .from('registrations')
    .insert([participant]);

  if (error) {
    console.error('Supabase Insert Error:', error);
    showToast('Registration failed: ' + error.message, 'error');
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    return;
  }

  localStorage.setItem('nexus_active_ticket', JSON.stringify(participant));
  window.location.href = 'pass.html';
});