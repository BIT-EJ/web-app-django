const { createClient } = require('@supabase/supabase-js');

module.exports = async function verificarAdmin(req) {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  if (!token) return null;

  const admin = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await admin.auth.getUser(token);
  if (error || !data.user) return null;

  const { data: perfil } = await admin
    .from('usuarios')
    .select('isAdmin')
    .eq('id', data.user.id)
    .maybeSingle();

  if (!perfil || !perfil.isAdmin) return null;
  return { admin, userId: data.user.id };
};
