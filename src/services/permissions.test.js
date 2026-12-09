import test from 'node:test';
import assert from 'node:assert/strict';
import { PERMISSIONS, defaultPermissions, normalizeUserAccess, hasPermission, canAccessScreen, getHomeScreen, validateAccessSettings } from './permissions.js';
import { createReservation } from './reservations.js';
import { updateManagedUser, changeUserActivation } from './userRegistry.js';

const admin = { id: 'admin', name: 'Admin', email: 'admin@unicet.edu.br', role: 'TI', active: true, accountType: 'administrator' };
const professor = { id: 'professor', name: 'Professor', email: 'prof@unicet.edu.br', role: 'Docente', active: true, accountType: 'professor' };

test('administrador tem todas as permissões, mesmo quando há overrides desmarcados', () => {
  for (const { key } of PERMISSIONS) assert.equal(hasPermission({ ...admin, permissions: { [key]: false } }, key), true);
  for (const screen of ['dashboard', 'floors', 'room-control', 'rooms', 'users', 'history', 'reservations', 'profile']) assert.equal(canAccessScreen(admin, screen), true);
  assert.equal(getHomeScreen(admin), 'dashboard');
});

test('Professor tem apenas solicitação e perfil por padrão e não recebe controles gerais', () => {
  assert.equal(getHomeScreen(professor), 'reservations');
  assert.equal(canAccessScreen(professor, 'reservations'), true);
  assert.equal(canAccessScreen(professor, 'profile'), true);
  for (const screen of ['dashboard', 'floors', 'room-control', 'rooms', 'users', 'history', 'inexistente']) assert.equal(canAccessScreen(professor, screen), false);
});

test('permissões personalizadas podem ser concedidas e revogadas sem alterar o tipo', () => {
  const custom = { ...professor, permissions: { ...defaultPermissions('professor'), controls: true, reservations: false } };
  assert.equal(hasPermission(custom, 'controls'), true);
  assert.equal(hasPermission(custom, 'reservations'), false);
  assert.equal(getHomeScreen(custom), 'profile');
  assert.equal(canAccessScreen({ ...custom, active: false }, 'floors'), false);
  assert.equal(hasPermission(null, 'users'), false);
  assert.equal(hasPermission(admin, 'inexistente'), false);
});

test('migra contas antigas para administrador e persiste configurações do Professor', () => {
  assert.equal(normalizeUserAccess({ id: 'legacy' }).accountType, 'administrator');
  const custom = { ...professor, permissions: { reservations: false, history: true } };
  assert.deepEqual(normalizeUserAccess(JSON.parse(JSON.stringify(custom))), normalizeUserAccess(custom));
  assert.equal(hasPermission(custom, 'history'), true);
  const denied = { ...professor, permissions: Object.fromEntries(PERMISSIONS.map(({ key }) => [key, false])) };
  assert.equal(getHomeScreen(denied), 'no-access');
});

test('valida tipos e permissões e cria novos usuários como professores por padrão', () => {
  assert.equal(validateAccessSettings({}).access.accountType, 'professor');
  for (const input of [{ accountType: 'hacker' }, { permissions: [] }, { permissions: null }, { permissions: { users: 'true' } }, { permissions: { unknown: true } }]) assert.equal(validateAccessSettings(input).ok, false);
});

test('impede remover ou desativar o último administrador ativo', () => {
  const users = [admin, professor];
  const details = { name: admin.name, email: admin.email, role: admin.role, accountType: 'professor' };
  assert.equal(updateManagedUser(users, admin.id, details).ok, false);
  assert.equal(changeUserActivation(users, admin.id, false, professor.id).ok, false);
  const second = { ...admin, id: 'second', email: 'second@unicet.edu.br' };
  assert.equal(updateManagedUser([...users, second], admin.id, details).ok, true);
  assert.equal(changeUserActivation([...users, second], admin.id, false, professor.id).ok, true);
  assert.equal(updateManagedUser([...users, { ...second, active: false }], admin.id, details).ok, false);
});

test('edição altera tipo e permissões do usuário preservando credenciais e dados pessoais', () => {
  const source = [admin, { ...professor, password: 'secreta', avatarUrl: 'foto' }];
  const updated = updateManagedUser(source, professor.id, { name: professor.name, email: professor.email, role: professor.role, accountType: 'professor', permissions: { ...defaultPermissions('professor'), dashboard: true } });
  assert.equal(updated.ok, true);
  assert.equal(updated.user.password, 'secreta');
  assert.equal(updated.user.avatarUrl, 'foto');
  assert.equal(hasPermission(updated.user, 'dashboard'), true);
  assert.equal(hasPermission(source[1], 'dashboard'), false);
});


test('revogação de solicitar salas bloqueia a criação mesmo com sala e horário livres', () => {
  const user = { ...professor, permissions: { ...defaultPermissions('professor'), reservations: false } };
  const now = 1000000000;
  const room = { id: 'r1', name: 'Sala', floor: 'Subsolo', active: true };
  const input = { roomId: room.id, start: now + 60000, end: now + 120000 };
  assert.equal(createReservation([], [room], user, input, 'new', now).ok, false);
  assert.equal(createReservation([], [room], professor, input, 'new', now).ok, true);
});
