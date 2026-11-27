const form  = document.getElementById('form');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const msg   = document.getElementById('msg');

let supabaseClient = null;

async function getSupabase() {
  if (supabaseClient) return supabaseClient;

  const resposta = await fetch('/api/config');
  const { url, key } = await resposta.json();

  supabaseClient = window.supabase.createClient(url, key);
  return supabaseClient;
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