// Lightweight JS to post to Formspree or your endpoint
const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  feedback.innerHTML = '';

  const data = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    subject: document.getElementById('subject').value.trim(),
    message: document.getElementById('message').value.trim(),
  };

  if (!data.name || !data.email || !data.message) {
    feedback.innerHTML = '<div class="error">Please fill in name, email, and message.</div>';
    return;
  }

  // Use your Formspree endpoint
  const endpoint = 'https://formspree.io/f/mandrzwo';

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (res.ok) {
      feedback.innerHTML = '<div class="success">Thanks! Your message was sent.</div>';
      form.reset();
    } else {
      const txt = await res.text();
      console.error('Form error', txt);
      feedback.innerHTML = '<div class="error">There was a problem sending your message. Try again later.</div>';
    }
  } catch (err) {
    console.error(err);
    feedback.innerHTML = '<div class="error">Network error — please try again later.</div>';
  }
});
