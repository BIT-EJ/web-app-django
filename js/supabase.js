let client = null;

export async function getClient() {
  if (client) return client;
  const { url, key } = await (await fetch('/api/config')).json();
  client = window.supabase.createClient(url, key);
  return client;
}

export async function carregarPerfil(c) {
  const { data: { session } } = await c.auth.getSession();
  if (!session) return null;
  const { data } = await c.from('usuarios').select('*').eq('id', session.user.id).maybeSingle();
  return data ? { session, perfil: data } : null;
}

export function paginaInicial(perfil) {
  return perfil.isAdmin ? '/pages/admin.html' : '/pages/user.html';
}

export async function exigirLogin(papel) {
  const c = await getClient();
  const ctx = await carregarPerfil(c);

  if (!ctx) {
    await c.auth.signOut();
    location.replace('/index.html');
    return new Promise(() => {});
  }

  const ehAdmin = ctx.perfil.isAdmin;
  if ((papel === 'admin' && !ehAdmin) || (papel === 'user' && ehAdmin)) {
    location.replace(paginaInicial(ctx.perfil));
    return new Promise(() => {});
  }

  document.getElementById('email-logado').textContent = ctx.perfil.email;
  montarConta(ctx.perfil.email);
  return { client: c, user: ctx.session.user, perfil: ctx.perfil };
}

function montarConta(email) {
  const conta = document.querySelector('.conta');
  const avatar = conta.querySelector('summary');
  avatar.textContent = email.charAt(0).toUpperCase();
  avatar.title = email;
  document.addEventListener('click', (e) => {
    if (!conta.contains(e.target)) conta.open = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') conta.open = false;
  });
}

export async function sair() {
  const c = await getClient();
  await c.auth.signOut();
  location.href = '/index.html';
}

export async function chamarApi(caminho, corpo) {
  const c = await getClient();
  const { data: { session } } = await c.auth.getSession();
  const resposta = await fetch(caminho, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session.access_token}`,
    },
    body: JSON.stringify(corpo),
  });
  const json = await resposta.json().catch(() => ({}));
  if (!resposta.ok) throw new Error(json.erro || 'Erro na requisição.');
  return json;
}

export async function listarSalas(c) {
  const { data, error } = await c.rpc('get_salas');
  if (error) throw error;
  return data.map((linha) => linha.sala);
}
