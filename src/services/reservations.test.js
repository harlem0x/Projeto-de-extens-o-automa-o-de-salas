import test from 'node:test';
import assert from 'node:assert/strict';
import { createReservation, cancelReservation, canControlReservation, getDaySchedule, isRoomAvailable, readReservations, saveReservations, validateReservationInterval } from './reservations.js';

const now = Date.parse('2026-12-08T09:00:30-03:00');
const minute = 60000;
const room = { id: 'room-1', name: 'Sala 101', floor: '1º Andar', active: true, online: true };
const user = { id: 'user-1', name: 'Professor', active: true };
const input = { roomId: room.id, start: now + 30 * minute, end: now + 90 * minute, purpose: ' Aula ' };
const create = (records = [], values = input, id = 'reservation-1') => createReservation(records, [room], user, values, id, now);

test('reserva uma sala livre para o usuário e preserva dados das demais reservas', () => {
  const result = create();
  assert.equal(result.ok, true);
  assert.equal(result.reservation.userId, user.id);
  assert.equal(result.reservation.roomName, room.name);
  assert.equal(result.reservation.purpose, 'Aula');
  assert.equal(result.reservation.status, 'confirmed');
});

test('bloqueia todas as formas de sobreposição, incluindo intervalos iguais e contidos', () => {
  const first = create().reservations;
  for (const [start, end] of [
    [input.start, input.end], [input.start + minute, input.end - minute],
    [input.start - minute, input.end + minute], [input.start - minute, input.start + minute],
    [input.end - minute, input.end + minute]
  ]) {
    assert.equal(create(first, { ...input, start, end }, 'reservation-2').ok, false);
    assert.equal(isRoomAvailable(first, room.id, start, end), false);
  }
});

test('permite horários consecutivos e reservas simultâneas de salas diferentes', () => {
  const first = create().reservations;
  assert.equal(create(first, { ...input, start: input.end, end: input.end + minute }, 'next').ok, true);
  assert.equal(create(first, { ...input, start: now + minute, end: input.start }, 'previous').ok, true);
  assert.equal(isRoomAvailable(first, 'another-room', input.start, input.end), true);
});

test('valida datas, término, passado, sala desativada e usuário desativado', () => {
  for (const [start, end] of [[NaN, input.end], [input.start, Infinity], [input.end, input.start], [input.start, input.start], [now - 2 * minute, input.end]]) {
    assert.equal(create([], { ...input, start, end }).ok, false);
  }
  assert.equal(validateReservationInterval(Math.floor(now / minute) * minute, now + minute, now).ok, true);
  assert.equal(createReservation([], [{ ...room, active: false }], user, input, 'x', now).ok, false);
  assert.equal(createReservation([], [room], { ...user, active: false }, input, 'x', now).ok, false);
  assert.equal(createReservation([], [room], null, input, 'x', now).ok, false);
  assert.equal(create([], { ...input, purpose: 'x'.repeat(201) }).ok, false);
});

test('cancelamento preserva o registro e libera o horário para nova reserva', () => {
  const first = create().reservations;
  const cancelled = cancelReservation(first, 'reservation-1', user.id, now);
  assert.equal(cancelled.ok, true);
  assert.equal(cancelled.reservations[0].status, 'cancelled');
  assert.equal(first[0].status, 'confirmed');
  assert.equal(create(cancelled.reservations, input, 'replacement').ok, true);
  assert.equal(cancelReservation(first, 'reservation-1', 'other-user', now).ok, false);
  assert.equal(cancelReservation(first, 'reservation-1', user.id, input.end).ok, false);
  assert.equal(cancelReservation(cancelled.reservations, 'reservation-1', user.id, now).ok, false);
});

test('controles são exclusivos do titular, da sala reservada e do intervalo confirmado', () => {
  const item = create().reservation;
  assert.equal(canControlReservation(item, user.id, room, input.start), true);
  assert.equal(canControlReservation(item, user.id, room, input.start - 1), false);
  assert.equal(canControlReservation(item, user.id, room, input.end), false);
  assert.equal(canControlReservation(item, 'other-user', room, input.start), false);
  assert.equal(canControlReservation(item, user.id, { ...room, id: 'another-room' }, input.start), false);
  assert.equal(canControlReservation(item, user.id, { ...room, active: false }, input.start), false);
  assert.equal(canControlReservation({ ...item, status: 'cancelled' }, user.id, room, input.start), false);
  assert.equal(canControlReservation(undefined, user.id, room, input.start), false);
});

test('agenda exibe intervalos livres e ocupados e recorta reservas que cruzam o dia', () => {
  const start = Date.parse('2026-12-08T00:00:00-03:00');
  const end = start + 24 * 60 * minute;
  const records = [
    { roomId: room.id, status: 'confirmed', start: start - minute, end: start + 60 * minute },
    { roomId: room.id, status: 'confirmed', start: end - 60 * minute, end: end + minute },
    { roomId: 'other', status: 'confirmed', start, end },
    { roomId: room.id, status: 'cancelled', start, end }
  ];
  assert.deepEqual(getDaySchedule(records, room.id, start, end), [
    { start, end: start + 60 * minute, available: false },
    { start: start + 60 * minute, end: end - 60 * minute, available: true },
    { start: end - 60 * minute, end, available: false }
  ]);
  assert.deepEqual(getDaySchedule([], room.id, start, end), [{ start, end, available: true }]);
});

test('persistência mantém os agendamentos e os conflitos entre sessões e contas', () => {
  const storage = { value: null, getItem() { return this.value; }, setItem(_key, value) { this.value = value; } };
  assert.deepEqual(readReservations(storage), []);
  const first = create();
  saveReservations(storage, first.reservations);
  const restored = readReservations(storage);
  assert.deepEqual(restored, first.reservations);
  assert.equal(createReservation(restored, [room], { ...user, id: 'other-user' }, input, 'another', now).ok, false);
});

test('dados corrompidos e falhas de armazenamento são informados, sem apagar reservas', () => {
  for (const raw of ['{', '{}', '[null]', '[{"id":"x"}]']) assert.throws(() => readReservations({ getItem: () => raw }));
  assert.throws(() => saveReservations({ setItem() { throw new Error('cheio'); } }, []), /cheio/);
  assert.throws(() => readReservations({ getItem() { throw new Error('bloqueado'); } }), /bloqueado/);
});
