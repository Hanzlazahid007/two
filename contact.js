import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value;
    const institution = document.getElementById('institution').value.trim();
    const message = document.getElementById('message').value.trim();
    const subscribe = document.getElementById('subscribe').checked;

    if (!name || !email || !subject || !message) {
      formStatus.textContent = 'Please fill in all required fields';
      formStatus.classList.add('error');
      return;
    }

    try {
      formStatus.textContent = 'Sending...';
      formStatus.classList.remove('error');
      formStatus.classList.remove('success');

      const { data, error } = await supabase.from('contact_messages').insert([
        {
          name,
          email,
          subject,
          institution,
          message,
          subscribe
        }
      ]);

      if (error) {
        throw new Error(error.message || 'Failed to send message');
      }

      formStatus.textContent = 'Message sent successfully! We will get back to you soon.';
      formStatus.classList.add('success');
      contactForm.reset();

      setTimeout(() => {
        formStatus.textContent = '';
      }, 5000);
    } catch (err) {
      console.error('Error:', err);
      formStatus.textContent = 'Error sending message. Please check your email and try again.';
      formStatus.classList.add('error');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-links a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (currentPath.endsWith(href) ||
        (currentPath === '/' && href === '/') ||
        (currentPath.includes(href) && href !== '/')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});
