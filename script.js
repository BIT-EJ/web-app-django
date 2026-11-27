const form  = document.getElementById('form');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const msg   = document.getElementById('msg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Busca as credenciais públicas do Supabase na sua API
  const resposta = await fetch('/api/config');
  const { url, key } = await resposta.json();

  const supabase = window.supabase.createClient(url, key);

  const { error } = await supabase.auth.signInWithPassword({
    email: email.value.trim(),
    password: senha.value,
  });

  msg.textContent = error ? 'Erro no login.' : 'Login deu certo!';
});