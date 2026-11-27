import { getClient, carregarPerfil, paginaInicial } from '/js/supabase.js';

const form  = document.getElementById('form');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const msg   = document.getElementById('msg');

(async () => {
  const client = await getClient();
  const ctx = await carregarPerfil(client);
  if (ctx) location.replace(paginaInicial(ctx.perfil));
})();

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  msg.textContent = '';

  const client = await getClient();

  const { error } = await client.auth.signInWithPassword({
    email: email.value.trim(),
    password: senha.value,
  });

  if (error) {
    msg.textContent = 'E-mail ou senha inválidos.';
    return;
  }

  const ctx = await carregarPerfil(client);
  if (!ctx) {
    await client.auth.signOut();
    msg.textContent = 'Usuário sem perfil cadastrado.';
    return;
  }

  location.href = paginaInicial(ctx.perfil);
});
