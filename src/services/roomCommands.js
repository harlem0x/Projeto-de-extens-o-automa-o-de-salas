export const ROOM_DEVICE_COMMANDS = [
  { key: 'door', field: 'doorOpen', equipment: 'Porta', on: 'Abrir', off: 'Fechar' },
  { key: 'light', field: 'light', equipment: 'Luz', on: 'Ligar', off: 'Desligar' },
  { key: 'ac', field: 'acOn', equipment: 'Ar-condicionado', on: 'Ligar', off: 'Desligar' }
];

// Estados offline não impedem a alternância dos dispositivos disponíveis.
export function shouldActivateRoomDevices(rooms, command) {
  const onlineRooms = rooms.filter((room) => room.active !== false && room.online);
  const devices = ROOM_DEVICE_COMMANDS.filter((device) => command === 'general' || device.key === command);
  return !onlineRooms.length || !onlineRooms.every((room) => devices.every((device) => room[device.field]));
}

// Prepara uma única atualização para evitar perda de comandos em operações em lote.
export function buildRoomCommandBatch(rooms, roomIds, command, enabled) {
  const ids = new Set(roomIds);
  const devices = ROOM_DEVICE_COMMANDS.filter((device) => command === 'general' || device.key === command);
  const entries = [];
  let changedCount = 0;
  let offlineCount = 0;
  const nextRooms = rooms.map((room) => {
    if (!ids.has(room.id) || room.active === false || !devices.length) return room;
    if (!room.online) offlineCount += 1;
    const nextRoom = { ...room };
    devices.forEach((device) => {
      if (room.online && room[device.field] === enabled) return;
      entries.push({
        room: room.name,
        floor: room.floor,
        equipment: device.equipment,
        action: enabled ? device.on : device.off,
        status: room.online ? 'Sucesso' : 'Falha'
      });
      if (room.online) {
        nextRoom[device.field] = enabled;
        changedCount += 1;
      }
    });
    return nextRoom;
  });
  return { rooms: nextRooms, entries, changedCount, offlineCount };
}
