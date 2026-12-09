import { validateAccessSettings, retainsActiveAdministrator } from './permissions.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (value) => String(value || '').trim();

export function validateUserDetails(users, input, userId) {
  const name = clean(input.name).replace(/\s+/g, ' ');
  const email = clean(input.email).toLowerCase();
  const role = clean(input.role);
  if (!name || !role || name.length > 100 || role.length > 100) return { ok: false, error: 'Informe nome e cargo com até 100 caracteres cada.' };
  if (!EMAIL_REGEX.test(email) || email.length > 254) return { ok: false, error: 'Informe um endereço de e-mail válido.' };
  if (users.some((user) => user.id !== userId && clean(user.email).toLowerCase() === email)) {
    return { ok: false, error: 'Este e-mail já está cadastrado, inclusive entre os usuários desativados.' };
  }
  return { ok: true, details: { name, email, role } };
}

export function updateManagedUser(users, userId, input) {
  const existing = users.find((user) => user.id === userId);
  if (!existing) return { ok: false, error: 'Usuário não encontrado.' };
  const result = validateUserDetails(users, input, userId);
  if (!result.ok) return result;
  const access = validateAccessSettings(input, existing);
  if (!access.ok) return access;
  const user = { ...existing, ...result.details, ...access.access };
  if (!retainsActiveAdministrator(users.map((item) => item.id === userId ? user : item))) return { ok: false, error: 'Mantenha pelo menos um administrador ativo no sistema.' };
  return { ok: true, user, users: users.map((item) => item.id === userId ? user : item) };
}

export function changeUserActivation(users, userId, active, currentUserId) {
  const existing = users.find((user) => user.id === userId);
  if (!existing) return { ok: false, error: 'Usuário não encontrado.' };
  if (userId === currentUserId && !active) return { ok: false, error: 'Você não pode desativar a própria conta durante a sessão.' };
  const user = { ...existing, active: Boolean(active) };
  if (!retainsActiveAdministrator(users.map((item) => item.id === userId ? user : item))) return { ok: false, error: 'Não é possível desativar o último administrador ativo.' };
  return { ok: true, user, users: users.map((item) => item.id === userId ? user : item) };
}

export function checkUserCredentials(users, rawEmail, rawPassword) {
  const email = clean(rawEmail).toLowerCase();
  const password = String(rawPassword || '');
  if (!email || !password.trim()) return { ok: false, error: 'Preencha o e-mail institucional e a senha.' };
  if (!EMAIL_REGEX.test(email)) return { ok: false, error: 'Informe um endereço de e-mail válido.' };
  const user = users.find((item) => clean(item.email).toLowerCase() === email);
  if (!user) return { ok: false, error: 'Este e-mail não foi encontrado nos cadastros deste navegador. Use o mesmo endereço e a mesma janela normal ou anônima em que a conta foi criada.' };
  if (user.active === false) return { ok: false, error: 'Esta conta está desativada. Entre em contato com a equipe de TI.' };
  if (user.password !== password) return { ok: false, error: 'Senha incorreta. Tente novamente ou utilize a recuperação de senha.' };
  return { ok: true, user };
}
