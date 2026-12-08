import test from 'node:test';
import assert from 'node:assert/strict';
import { buildRoomCommandBatch, shouldActivateRoomDevices } from './roomCommands.js';

const rooms = [
  { id: 'a', name: 'Sala A', floor: 'Subsolo', online: true, doorOpen: false, light: false, acOn: true, acTemp: 22 },
  { id: 'b', name: 'Sala B', floor: '1º Andar', online: true, doorOpen: true, light: false, acOn: false, acTemp: 23 },
  { id: 'c', name: 'Sala C', floor: 'Subsolo', online: false, doorOpen: false, light: false, acOn: false, acTemp: 24 }
];

test('ativação em lote altera somente a coluna e as salas filtradas, sem duplicar IDs', () => {
  const before = structuredClone(rooms);
  const batch = buildRoomCommandBatch(rooms, ['a', 'a'], 'light', true);
  assert.deepEqual(batch.rooms[0], { ...rooms[0], light: true });
  assert.deepEqual(batch.rooms.slice(1), rooms.slice(1));
  assert.deepEqual(rooms, before);
  assert.equal(batch.changedCount, 1);
  assert.deepEqual(batch.entries, [{ room: 'Sala A', floor: 'Subsolo', equipment: 'Luz', action: 'Ligar', status: 'Sucesso' }]);
});

test('Geral ativa todos os dispositivos e desativa todos em uma sala com estado parcial', () => {
  const on = buildRoomCommandBatch(rooms, ['a', 'b'], 'general', true);
  assert(on.rooms.slice(0, 2).every(room => room.doorOpen && room.light && room.acOn));
  assert.equal(on.changedCount, 4);
  assert.equal(on.entries.length, 4);
  const off = buildRoomCommandBatch(rooms, ['a', 'b'], 'general', false);
  assert(off.rooms.slice(0, 2).every(room => !room.doorOpen && !room.light && !room.acOn));
  assert.equal(off.changedCount, 2);
  assert.equal(off.entries.find(entry => entry.equipment === 'Porta').action, 'Fechar');
  assert.equal(off.rooms[0].acTemp, 22);
});

test('salas offline permanecem inalteradas e geram falhas sem bloquear as salas online', () => {
  const batch = buildRoomCommandBatch(rooms, ['a', 'c'], 'general', true);
  assert.deepEqual(batch.rooms[2], rooms[2]);
  assert.equal(batch.offlineCount, 1);
  assert.equal(batch.changedCount, 2);
  assert.equal(batch.entries.filter(entry => entry.status === 'Falha').length, 3);
  assert.equal(batch.entries.filter(entry => entry.status === 'Sucesso').length, 2);
});

test('ativação repetida não alterna nem registra alterações já aplicadas', () => {
  const first = buildRoomCommandBatch(rooms, ['a', 'b'], 'door', true);
  const repeated = buildRoomCommandBatch(first.rooms, ['a', 'b'], 'door', true);
  assert.equal(first.changedCount, 1);
  assert.deepEqual(repeated.rooms, first.rooms);
  assert.equal(repeated.entries.length, 0);
});

test('filtro vazio ou IDs desconhecidos não alteram dispositivos', () => {
  for (const ids of [[], ['unknown']]) {
    const batch = buildRoomCommandBatch(rooms, ids, 'general', true);
    assert.deepEqual(batch.rooms, rooms);
    assert.equal(batch.entries.length, 0);
  }
});


test('duplo clique alterna cada coluna entre ativar e desativar, inclusive Geral', () => {
  for (const command of ['door', 'light', 'ac', 'general']) {
    const ids = ['a', 'b', 'c'];
    assert.equal(shouldActivateRoomDevices(rooms, command), true);
    const on = buildRoomCommandBatch(rooms, ids, command, shouldActivateRoomDevices(rooms, command));
    assert.equal(shouldActivateRoomDevices(on.rooms, command), false);
    const off = buildRoomCommandBatch(on.rooms, ids, command, shouldActivateRoomDevices(on.rooms, command));
    assert.equal(shouldActivateRoomDevices(off.rooms, command), true);
    assert.deepEqual(off.rooms[2], rooms[2]);
    assert(off.entries.some(entry => entry.status === 'Sucesso'));
  }
});

test('alternância usa somente os estados das salas filtradas e online', () => {
  assert.equal(shouldActivateRoomDevices([rooms[0]], 'ac'), false);
  assert.equal(shouldActivateRoomDevices([rooms[1]], 'ac'), true);
  assert.equal(shouldActivateRoomDevices([rooms[0], rooms[2]], 'ac'), false);
  assert.equal(shouldActivateRoomDevices([], 'general'), true);
});
