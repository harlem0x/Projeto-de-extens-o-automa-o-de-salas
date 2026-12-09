import test from 'node:test';
import assert from 'node:assert/strict';
import { getHomeScreen } from './permissions.js';
import { validateUserDetails, updateManagedUser, changeUserActivation, checkUserCredentials } from './userRegistry.js';

const users = [
  { id: 'self', name: 'Equipe de TI', email: 'ti@unicet.edu.br', role: 'Técnico de TI', password: 'unicet2026', avatarUrl: 'foto', avatarColor: '#086B43', active: true },
  { id: 'other', name: 'Maria', email: 'maria@unicet.edu.br', role: 'Analista', password: 'senha123', active: false }
];
const details = { name: '  Ana   Silva ', email: ' ANA@UNICET.EDU.BR ', role: ' Analista de TI ' };

test('valida e normaliza os dados de novos usuários', () => {
  assert.deepEqual(validateUserDetails(users, details), { ok: true, details: { name: 'Ana Silva', email: 'ana@unicet.edu.br', role: 'Analista de TI' } });
  for (const invalid of [{ name: '' }, { role: ' ' }, { email: 'inválido' }, { name: 'a'.repeat(101) }, { role: 'a'.repeat(101) }]) {
    assert.equal(validateUserDetails(users, { ...details, ...invalid }).ok, false);
  }
});

test('impede e-mails duplicados inclusive de contas desativadas e permite o próprio e-mail na edição', () => {
  assert.equal(validateUserDetails(users, { ...details, email: ' MARIA@UNICET.EDU.BR ' }).ok, false);
  assert.equal(validateUserDetails(users, { ...details, email: ' TI@UNICET.EDU.BR ' }, 'self').ok, true);
});

test('edição preserva senha, foto e situação e não altera a lista original', () => {
  const before = structuredClone(users);
  const updated = updateManagedUser(users, 'other', { ...details, active: true, password: 'alterada' });
  assert.equal(updated.ok, true);
  assert.equal(updated.user.name, 'Ana Silva');
  assert.equal(updated.user.email, 'ana@unicet.edu.br');
  assert.equal(updated.user.password, 'senha123');
  assert.equal(updated.user.active, false);
  const self = updateManagedUser(users, 'self', details);
  assert.equal(self.user.avatarUrl, 'foto');
  assert.deepEqual(users, before);
  assert.equal(updateManagedUser(users, 'missing', details).ok, false);
});

test('desativação bloqueia login e reativação permite acesso com a senha preservada', () => {
  const disabled = changeUserActivation(users, 'other', false, 'self');
  assert.equal(checkUserCredentials(disabled.users, 'maria@unicet.edu.br', 'senha123').ok, false);
  const enabled = changeUserActivation(disabled.users, 'other', true, 'self');
  assert.equal(checkUserCredentials(enabled.users, ' MARIA@UNICET.EDU.BR ', 'senha123').ok, true);
  assert.equal(checkUserCredentials(enabled.users, 'maria@unicet.edu.br', 'errada').ok, false);
  const restored = JSON.parse(JSON.stringify(disabled.users));
  assert.equal(checkUserCredentials(restored, 'maria@unicet.edu.br', 'senha123').ok, false);
});

test('impede desativar a própria conta e não altera contas inexistentes', () => {
  assert.equal(changeUserActivation(users, 'self', false, 'self').ok, false);
  assert.equal(changeUserActivation(users, 'missing', false, 'self').ok, false);
  assert.equal(users[0].active, true);
});

test('contas anteriores sem campo active continuam autorizadas e valida credenciais inválidas', () => {
  assert.equal(checkUserCredentials([{ ...users[0], active: undefined }], 'ti@unicet.edu.br', 'unicet2026').ok, true);
  for (const [email, password] of [['', ''], ['inválido', 'senha123'], ['desconhecido@unicet.edu.br', 'senha123'], ['ti@unicet.edu.br', 'errada']]) {
    assert.equal(checkUserCredentials(users, email, password).ok, false);
  }
});


test('Professor cadastrado faz login e segue para solicitação; armazenamento anônimo isolado não contém sua conta', () => {
  const professor = { id: 'prof', name: 'Professor', email: 'professor@unicet.edu.br', role: 'Docente', password: 'senha123', active: true, accountType: 'professor' };
  const normalWindow = JSON.parse(JSON.stringify([...users, professor]));
  const anonymousWindow = JSON.parse(JSON.stringify(users));
  const result = checkUserCredentials(normalWindow, ' PROFESSOR@UNICET.EDU.BR ', 'senha123');
  assert.equal(result.ok, true);
  assert.equal(getHomeScreen(result.user), 'reservations');
  const isolated = checkUserCredentials(anonymousWindow, professor.email, professor.password);
  assert.equal(isolated.ok, false);
  assert.match(isolated.error, /cadastros deste navegador/);
  assert(!isolated.error.includes('Equipe de TI'));
});
