const verificarAdmin = require('../lib/verificar-admin');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido.' });

  const ctx = await verificarAdmin(req);
  if (!ctx) return res.status(403).json({ erro: 'Acesso negado.' });

  const { id } = req.body || {};
  if (!id) return res.status(400).json({ erro: 'Usuário não informado.' });
  if (id === ctx.userId) return res.status(400).json({ erro: 'Você não pode excluir a si mesmo.' });

  const { error } = await ctx.admin.auth.admin.deleteUser(id);
  if (error) return res.status(400).json({ erro: error.message });
  res.json({ ok: true });
};
