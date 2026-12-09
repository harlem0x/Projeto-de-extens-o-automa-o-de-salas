import test from 'node:test';
import assert from 'node:assert/strict';
import { visibleReservations, reservationPhase, filterReservationOverview } from './reservationViews.js';
import { canAccessScreen, getHomeScreen, defaultPermissions } from './permissions.js';

const now = new Date('2026-12-09T12:00:00').getTime();
const professor = { id: 'prof', accountType: 'professor', active: true };
const admin = { id: 'admin', accountType: 'administrator', active: true };
const minute = 60000;
const item = { id: 'own', roomId: 'r1', userId: professor.id, userName: 'Professora Ana', roomName: 'Sala 2', floor: 'Subsolo', purpose: 'Aula de programação', start: now - minute, end: now + minute, status: 'confirmed' };
const items = [item,
  { ...item, id: 'other', userId: 'other', userName: 'Professor Carlos', roomName: 'Sala 10', floor: '1º Andar' },
  { ...item, id: 'future', start: now + minute, end: now + 2 * minute },
  { ...item, id: 'ended', start: now - 2 * minute, end: now },
  { ...item, id: 'cancelled', status: 'cancelled' }
];

test('usuário comum acompanha somente suas próprias reservas agendadas ou em uso', () => {
  assert.deepEqual(visibleReservations(items, professor, now).map((entry) => entry.id), ['own', 'future']);
  assert.deepEqual(visibleReservations(items, { ...professor, active: false }, now), []);
  assert.deepEqual(visibleReservations(items, null, now), []);
});

test('administrador acompanha todas as solicitações, inclusive encerradas e canceladas', () => {
  assert.deepEqual(visibleReservations(items, admin, now), items);
  assert.deepEqual(filterReservationOverview(items, { status: 'active' }, now).map((entry) => entry.id), ['own', 'other', 'future']);
  assert.equal(filterReservationOverview(items, { status: 'all' }, now).length, 5);
});

test('acompanhamento administrativo é independente da criação de reservas', () => {
  const observer = { ...professor, permissions: { ...defaultPermissions('professor'), reservations: false, manageReservations: true } };
  assert.deepEqual(visibleReservations(items, observer, now), items);
  assert.equal(canAccessScreen(observer, 'reservations'), true);
  assert.equal(canAccessScreen(observer, 'reservation-request'), false);
  assert.equal(getHomeScreen(observer), 'reservations');
  assert.equal(canAccessScreen(professor, 'reservation-request'), true);
  const denied = { ...professor, permissions: { reservations: false, manageReservations: false } };
  assert.deepEqual(visibleReservations(items, denied, now), []);
});

test('situação muda corretamente nos limites de início e término', () => {
  assert.equal(reservationPhase(item, item.start - 1), 'scheduled');
  assert.equal(reservationPhase(item, item.start), 'in-use');
  assert.equal(reservationPhase(item, item.end), 'ended');
  assert.equal(reservationPhase({ ...item, status: 'cancelled' }, now), 'cancelled');
});

test('filtros de busca, situação e andar combinam sem alterar a coleção original', () => {
  const before = structuredClone(items);
  assert.deepEqual(filterReservationOverview(items, { query: ' carlos ', floor: '1º Andar', status: 'in-use' }, now).map((entry) => entry.id), ['other']);
  assert.equal(filterReservationOverview(items, { status: 'cancelled', query: 'programação' }, now).length, 1);
  assert.equal(filterReservationOverview(items, { status: 'scheduled' }, now).length, 1);
  assert.deepEqual(items, before);
});

test('filtro por data inclui reservas que atravessam o dia sem incluir intervalos adjacentes', () => {
  const start = new Date('2026-12-09T00:00:00').getTime();
  const end = new Date('2026-12-10T00:00:00').getTime();
  const crossing = { ...item, id: 'cross', start: start - minute, end: start + minute };
  const previous = { ...item, id: 'previous', start: start - 2 * minute, end: start };
  const next = { ...item, id: 'next', start: end, end: end + minute };
  assert.deepEqual(filterReservationOverview([crossing, previous, next], { status: 'all', date: '2026-12-09' }, now).map((entry) => entry.id), ['cross']);
});
