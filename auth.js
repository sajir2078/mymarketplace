
import { supabase } from './supabase-config.js';

const SITE_URL = 'https://mymarketplace-qo9g.netlify.app/';

// Customer Signup
document.getElementById('signup-form')
.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: name },
      emailRedirectTo: SITE_URL
    }
  });

  if (error) {
    alert(error.message);
    return;
  }

  alert('Verification email sent. Please check your inbox.');
});

// Resend Verification Email
const resendForm = document.getElementById('resend-form');

if (resendForm) {
  resendForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('resend-email').value;

    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
      options: {
        emailRedirectTo: SITE_URL
      }
    });

    if (error) {
      alert(error.message);
      return;
    }

    alert('Verification email sent again. Check your inbox.');
  });
}

// Customer Login
document.getElementById('login-form')
.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    alert(error.message);
    return;
  }

  alert('Login successful! Welcome to MyMarketplace.');
  location.reload();
});

// Customer Logout
document.getElementById('logout-button')
.addEventListener('click', async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    alert(error.message);
    return;
  }

  alert('You have logged out.');
  location.reload();
});
