export function localDateValue(time = Date.now()) {
  const date = new Date(time);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
export function timeValue(time) {
  return new Date(time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}
export function reservationPeriod(start, end) {
  return `${new Date(start).toLocaleDateString('pt-BR')} · ${timeValue(start)} – ${new Date(start).toDateString() === new Date(end).toDateString() ? '' : `${new Date(end).toLocaleDateString('pt-BR')} `}${timeValue(end)}`;
}
