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

// Handle Form Submission & Save to Supabase PostgreSQL
regForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const submitBtn = regForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Generating Pass...';
  submitBtn.disabled = true;

  const participant = {
    id: 'NX26-' + Math.floor(1000 + Math.random() * 9000),
    name: document.getElementById('fullName').value.trim(),
    email: document.getElementById('email').value.trim(),
    college: document.getElementById('college').value.trim(),
    track: document.getElementById('track').value,
    checked_in: false
  };

  // Insert into Supabase 'registrations' table
  const { error } = await supabaseClient
    .from('registrations')
    .insert([participant]);

  if (error) {
    console.error('Supabase Insert Error:', error);
    alert('Registration failed: ' + error.message);
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    return;
  }

  // Save active ticket locally for instant QR rendering on pass.html
  localStorage.setItem('nexus_active_ticket', JSON.stringify(participant));

  // Redirect to QR Ticket Pass
  window.location.href = 'pass.html';
});