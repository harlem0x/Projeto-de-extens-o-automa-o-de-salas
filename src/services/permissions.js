export const USER_TYPES = [
  { value: 'administrator', label: 'Administrador' },
  { value: 'professor', label: 'Professor' }
];
export const PERMISSIONS = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'controls', label: 'Controles gerais dos dispositivos' },
  { key: 'reservations', label: 'Solicitar salas e controlar suas reservas' },
  { key: 'manageReservations', label: 'Acompanhar todas as solicitações de sala' },
  { key: 'profile', label: 'Meu perfil' },
  { key: 'rooms', label: 'Gerenciar salas' },
  { key: 'users', label: 'Gerenciar usuários, tipos e permissões' },
  { key: 'history', label: 'Histórico de ações' }
];
const SCREEN_PERMISSIONS = { dashboard: 'dashboard', floors: 'controls', 'room-control': 'controls', reservations: 'reservations', 'reservation-request': 'reservations', profile: 'profile', rooms: 'rooms', users: 'users', history: 'history' };

export function defaultPermissions(accountType) {
  return Object.fromEntries(PERMISSIONS.map(({ key }) => [key, accountType === 'administrator' || ['reservations', 'profile'].includes(key)]));
}

export function normalizeUserAccess(user) {
  // Contas anteriores à implementação dos tipos mantêm o acesso administrativo.
  const accountType = user.accountType === undefined || user.accountType === 'administrator' ? 'administrator' : 'professor';
  const defaults = defaultPermissions(accountType);
  return {
    accountType,
    permissions: Object.fromEntries(PERMISSIONS.map(({ key }) => [key, accountType === 'administrator' ? true : typeof user.permissions?.[key] === 'boolean' ? user.permissions[key] : defaults[key]]))
  };
}

export function hasPermission(user, key) {
  return Boolean(user && user.active !== false && PERMISSIONS.some((item) => item.key === key) && normalizeUserAccess(user).permissions[key]);
}

export function canAccessScreen(user, screen) {
  if (screen === 'reservations') return hasPermission(user, 'reservations') || hasPermission(user, 'manageReservations');
  return screen === 'login' || (screen === 'no-access' && Boolean(user)) || hasPermission(user, SCREEN_PERMISSIONS[screen]);
}

export function getHomeScreen(user) {
  for (const screen of ['dashboard', 'reservations', 'profile', 'floors', 'rooms', 'users', 'history']) {
    if (canAccessScreen(user, screen)) return screen;
  }
  return 'no-access';
}

export function validateAccessSettings(input, existing) {
  const accountType = input.accountType ?? (existing ? normalizeUserAccess(existing).accountType : 'professor');
  if (!USER_TYPES.some((item) => item.value === accountType)) return { ok: false, error: 'Selecione um tipo de usuário válido.' };
  if (input.permissions !== undefined && (!input.permissions || Array.isArray(input.permissions) || typeof input.permissions !== 'object' || Object.entries(input.permissions).some(([key, value]) => !PERMISSIONS.some((item) => item.key === key) || typeof value !== 'boolean'))) {
    return { ok: false, error: 'As permissões informadas são inválidas.' };
  }
  const inherited = existing && normalizeUserAccess(existing).accountType === accountType ? normalizeUserAccess(existing).permissions : defaultPermissions(accountType);
  return { ok: true, access: normalizeUserAccess({ accountType, permissions: input.permissions === undefined ? inherited : { ...defaultPermissions(accountType), ...input.permissions } }) };
}

export function retainsActiveAdministrator(users) {
  return users.some((user) => user.active !== false && normalizeUserAccess(user).accountType === 'administrator');
}
