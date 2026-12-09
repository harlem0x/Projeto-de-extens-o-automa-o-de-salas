import { hasPermission } from './permissions.js';

export function reservationPhase(item, now) {
  if (item.status === 'cancelled') return 'cancelled';
  if (item.end <= now) return 'ended';
  return item.start <= now ? 'in-use' : 'scheduled';
}

export function visibleReservations(items, user, now) {
  if (hasPermission(user, 'manageReservations')) return items;
  if (!hasPermission(user, 'reservations')) return [];
  return items.filter((item) => item.userId === user.id && item.status === 'confirmed' && item.end > now);
}

export function filterReservationOverview(items, filters, now) {
  const query = (filters.query || '').trim().toLocaleLowerCase('pt-BR');
  return items.filter((item) => {
    const phase = reservationPhase(item, now);
    const matchesStatus = filters.status === 'all' || (!filters.status || filters.status === 'active' ? ['in-use', 'scheduled'].includes(phase) : filters.status === phase);
    let matchesDate = true;
    if (filters.date) {
      const start = new Date(`${filters.date}T00:00`);
      const end = new Date(start); end.setDate(end.getDate() + 1);
      matchesDate = item.start < end.getTime() && item.end > start.getTime();
    }
    return matchesStatus && matchesDate && (!filters.floor || filters.floor === 'all' || item.floor === filters.floor) &&
      `${item.roomName} ${item.userName} ${item.purpose || ''}`.toLocaleLowerCase('pt-BR').includes(query);
  }).sort((a, b) => a.start - b.start || a.roomName.localeCompare(b.roomName, 'pt-BR', { numeric: true }));
}
