import { hasPermission } from './permissions.js';

export const RESERVATIONS_STORAGE_KEY = 'autocet_room_reservations';

export function overlaps(start, end, otherStart, otherEnd) {
  return start < otherEnd && end > otherStart;
}

export function validateReservationInterval(start, end, now = Date.now()) {
  if (!Number.isFinite(start) || !Number.isFinite(end)) return { ok: false, error: 'Informe uma data e horários válidos.' };
  if (end <= start) return { ok: false, error: 'O horário de término deve ser posterior ao início.' };
  if (start < Math.floor(now / 60000) * 60000 || end <= now) return { ok: false, error: 'Escolha um período que ainda não começou ou comece no minuto atual.' };
  return { ok: true };
}

export function isRoomAvailable(reservations, roomId, start, end) {
  return Number.isFinite(start) && Number.isFinite(end) && end > start && !reservations.some((item) => (
    item.roomId === roomId && item.status === 'confirmed' && overlaps(start, end, item.start, item.end)
  ));
}

export function createReservation(reservations, rooms, user, input, id, now = Date.now()) {
  if (!user || user.active === false) return { ok: false, error: 'Entre com uma conta ativa para solicitar uma sala.' };
  if (!hasPermission(user, 'reservations')) return { ok: false, error: 'Você não tem permissão para solicitar salas.' };
  const room = rooms.find((item) => item.id === input.roomId && item.active !== false);
  if (!room) return { ok: false, error: 'Esta sala não está disponível para reserva.' };
  const valid = validateReservationInterval(input.start, input.end, now);
  if (!valid.ok) return valid;
  if (!isRoomAvailable(reservations, room.id, input.start, input.end)) return { ok: false, error: 'A sala já está reservada nesse intervalo. Escolha outro horário ou outra sala.' };
  if (!id || reservations.some((item) => item.id === id)) return { ok: false, error: 'Não foi possível identificar a reserva. Tente novamente.' };
  const purpose = String(input.purpose || '').trim();
  if (purpose.length > 200) return { ok: false, error: 'A finalidade deve ter até 200 caracteres.' };
  const reservation = {
    id, roomId: room.id, roomName: room.name, floor: room.floor,
    userId: user.id, userName: user.name, start: input.start, end: input.end,
    purpose, status: 'confirmed', createdAt: now
  };
  return { ok: true, reservation, reservations: [...reservations, reservation] };
}

export function cancelReservation(reservations, id, userId, now = Date.now()) {
  const item = reservations.find((reservation) => reservation.id === id);
  if (!item || item.userId !== userId) return { ok: false, error: 'Você só pode cancelar suas próprias reservas.' };
  if (item.status !== 'confirmed' || item.end <= now) return { ok: false, error: 'Esta reserva já foi cancelada ou encerrada.' };
  return { ok: true, reservations: reservations.map((reservation) => reservation.id === id ? { ...reservation, status: 'cancelled', cancelledAt: now } : reservation) };
}

export function canControlReservation(reservation, userId, room, now = Date.now()) {
  return Boolean(reservation && reservation.userId === userId && reservation.status === 'confirmed' &&
    reservation.start <= now && now < reservation.end && room && room.id === reservation.roomId && room.active !== false);
}

export function readReservations(storage) {
  const raw = storage.getItem(RESERVATIONS_STORAGE_KEY);
  if (raw === null) return [];
  const parsed = JSON.parse(raw);
  const ids = new Set();
  if (!Array.isArray(parsed)) throw new Error('Cadastro de reservas inválido.');
  for (const item of parsed) {
    if (!item || !['id', 'roomId', 'userId', 'roomName', 'floor', 'userName'].every((key) => typeof item[key] === 'string' && item[key]) ||
      !Number.isFinite(item.start) || !Number.isFinite(item.end) || item.end <= item.start ||
      !['confirmed', 'cancelled'].includes(item.status) || (item.purpose !== undefined && typeof item.purpose !== 'string') || ids.has(item.id)) throw new Error('Cadastro de reservas inválido.');
    ids.add(item.id);
  }
  return parsed;
}

export function saveReservations(storage, reservations) {
  storage.setItem(RESERVATIONS_STORAGE_KEY, JSON.stringify(reservations));
}

export function getDaySchedule(reservations, roomId, dayStart, dayEnd) {
  const busy = reservations.filter((item) => item.roomId === roomId && item.status === 'confirmed' && overlaps(dayStart, dayEnd, item.start, item.end))
    .map((item) => ({ start: Math.max(item.start, dayStart), end: Math.min(item.end, dayEnd) }))
    .sort((a, b) => a.start - b.start);
  const segments = [];
  let cursor = dayStart;
  for (const item of busy) {
    if (item.start > cursor) segments.push({ start: cursor, end: item.start, available: true });
    const end = Math.max(cursor, item.end);
    if (end > cursor) segments.push({ start: Math.max(cursor, item.start), end, available: false });
    cursor = end;
  }
  if (cursor < dayEnd) segments.push({ start: cursor, end: dayEnd, available: true });
  return segments;
}
