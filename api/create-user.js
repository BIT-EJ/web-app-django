const verificarAdmin = require('../lib/verificar-admin');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido.' });

  const ctx = await verificarAdmin(req);
  if (!ctx) return res.status(403).json({ erro: 'Acesso negado.' });

  const { email, password, salas } = req.body || {};
  if (!email || !password || password.length < 6) {
    return res.status(400).json({ erro: 'Informe o e-mail e uma senha com no mínimo 6 caracteres.' });
  }

  const { error } = await ctx.admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { salas: Array.isArray(salas) ? salas : [] },
  });

  if (error) return res.status(400).json({ erro: error.message });
  res.json({ ok: true });
};
