
import { supabase } from './supabase-config.js';

// Customer Signup
document.getElementById('signup-form')
.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: name }
    }
  });

  if (error) {
    alert(error.message);
    return;
  }

  alert('Signup successful! Please check your email for verification.');
});

// Customer Login
document.getElementById('login-form')
.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  const { data, error } = await supabase.auth.signInWithPassword({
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
