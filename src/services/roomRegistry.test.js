import test from 'node:test';
import assert from 'node:assert/strict';
import { createRoom, loadRoomRegistry, saveRoomRegistry, ROOM_STORAGE_KEY } from './roomRegistry.js';
import { buildRoomCommandBatch, shouldActivateRoomDevices } from './roomCommands.js';

const input = { name: ' Sala   Nova ', floor: 'Subsolo', type: 'classroom', active: true };
const newRoom = () => createRoom([], input, 'new-room').room;

test('cadastro normaliza nome e inicia dispositivos desligados com porta fechada', () => {
  const result = createRoom([], input, 'new-room');
  assert.equal(result.ok, true);
  assert.deepEqual(result.room, { id: 'new-room', name: 'Sala Nova', floor: 'Subsolo', type: 'classroom', active: true, online: true, light: false, doorOpen: false, acOn: false, acTemp: 22 });
});

test('valida nome, andar e tipo e impede duplicidade inclusive em salas desativadas', () => {
  for (const invalid of [{ name: ' ' }, { name: 'a'.repeat(81) }, { floor: 'inexistente' }, { type: 'inexistente' }]) {
    assert.equal(createRoom([], { ...input, ...invalid }, 'new-room').ok, false);
  }
  const rooms = [{ ...newRoom(), active: false }];
  assert.equal(createRoom(rooms, { ...input, name: 'sala nova' }, 'second').ok, false);
  assert.equal(createRoom(rooms, { ...input, floor: '1º Andar' }, 'second').ok, true);
});

test('persiste cadastro e ativação e restaura salas novas após recarregar', () => {
  const storage = { data: null, getItem(key) { assert.equal(key, ROOM_STORAGE_KEY); return this.data; }, setItem(key, value) { assert.equal(key, ROOM_STORAGE_KEY); this.data = value; } };
  const defaults = loadRoomRegistry(storage);
  assert.equal(defaults.length, 20);
  assert(defaults.every(room => room.active));
  const rooms = [...defaults.map(room => ({ ...room, active: false })), { ...newRoom(), light: true }];
  saveRoomRegistry(storage, rooms);
  const restored = loadRoomRegistry(storage);
  assert.equal(restored.length, 21);
  assert(restored.slice(0, 20).every(room => !room.active));
  assert.equal(restored[20].name, 'Sala Nova');
  assert.equal(restored[20].light, false);
  saveRoomRegistry(storage, []);
  assert.deepEqual(loadRoomRegistry(storage), []);
});

test('cadastro inválido ou armazenamento bloqueado utiliza os dados iniciais', () => {
  for (const value of ['{', '{}', '[null]', '[{"id":"x","active":true}]']) {
    assert.equal(loadRoomRegistry({ getItem: () => value }).length, 20);
  }
  assert.equal(loadRoomRegistry({ getItem() { throw new Error('bloqueado'); } }).length, 20);
  assert.throws(() => saveRoomRegistry({ setItem() { throw new Error('cheio'); } }, []), /cheio/);
});

test('salas desativadas são ignoradas por comandos individuais em lote e pela decisão da coluna', () => {
  const inactive = { ...newRoom(), active: false };
  const active = { ...newRoom(), id: 'other', light: true };
  const rooms = [inactive, active];
  assert.equal(shouldActivateRoomDevices(rooms, 'light'), false);
  const batch = buildRoomCommandBatch(rooms, rooms.map(room => room.id), 'general', true);
  assert.deepEqual(batch.rooms[0], inactive);
  assert.equal(batch.entries.length, 2);
  assert.equal(batch.offlineCount, 0);
  const disabled = buildRoomCommandBatch([inactive], [inactive.id], 'general', false);
  assert.deepEqual(disabled.rooms, [inactive]);
  assert.equal(disabled.entries.length, 0);
});
