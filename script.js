const form  = document.getElementById('form');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const msg   = document.getElementById('msg');

let supabase = null;

async function getSupabase() {
  if (supabase) return supabase;

  const resposta = await fetch('/api/config');
  const { url, key } = await resposta.json();

  supabase = window.supabase.createClient(url, key);
  return supabase;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const client = await getSupabase();

  const { error } = await client.auth.signInWithPassword({
    email: email.value.trim(),
    password: senha.value,
  });

  msg.textContent = error ? 'E-mail ou senha inválidos.' : '';
});