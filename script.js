const msg = document.getElementById('msg');

document.getElementById('f').onsubmit = async e => {
  e.preventDefault();
  const { url, key } = await (await fetch('/api/config')).json();
  const supabase = window.supabase.createClient(url, key);

  const { error } = await supabase.auth.signInWithPassword({
    email: email.value.trim(),
    password: senha.value
  });

  msg.textContent = error ? 'Erro no login.' : 'Login deu certo!';
  msg.style.color = error ? '#ff5c5c' : '#2ecc71';
};
