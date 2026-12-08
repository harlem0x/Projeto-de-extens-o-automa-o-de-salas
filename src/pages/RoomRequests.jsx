import React, { useState } from 'react';
import { CalendarDays, Search, Clock, ArrowUpRight } from 'lucide-react';
import { useAutomation } from '../context/automationState';
import HelpButton from '../components/ui/HelpButton';
import { getDaySchedule, isRoomAvailable, validateReservationInterval } from '../services/reservations';
import { localDateValue, timeValue, reservationPeriod } from '../services/reservationDates';
import useCurrentTime from '../hooks/useCurrentTime';

const field = 'w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#086B43]';
const button = 'rounded-xl bg-[#086B43] hover:bg-[#16834F] text-white font-semibold px-5 py-3 disabled:opacity-50 disabled:cursor-not-allowed';
const initialPeriod = () => {
  const now = Date.now();
  const end = now + 60 * 60000;
  if (localDateValue(now) !== localDateValue(end)) {
    const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
    return { date: localDateValue(tomorrow.getTime()), start: '09:00', end: '10:00' };
  }
  return { date: localDateValue(now), start: timeValue(now), end: timeValue(end) };
};

export default function RoomRequests() {
  const { rooms, reservations, reservationsError, refreshReservations, reserveRoom, cancelMyReservation, userProfile, setCurrentScreen } = useAutomation();
  const now = useCurrentTime();
  const [mode, setMode] = useState('room');
  const [period, setPeriod] = useState(initialPeriod);
  const [roomId, setRoomId] = useState('');
  const [purpose, setPurpose] = useState('');
  const [search, setSearch] = useState(null);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [mineFilter, setMineFilter] = useState('upcoming');
  const sortedRooms = [...rooms].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR', { numeric: true }) || a.floor.localeCompare(b.floor));
  const selectedRoom = search && rooms.find((room) => room.id === search.roomId);
  const availableRooms = search?.mode === 'time' ? sortedRooms.filter((room) => isRoomAvailable(reservations, room.id, search.start, search.end)) : [];
  const dayStart = search ? new Date(`${search.date}T00:00`).getTime() : 0;
  const nextDay = new Date(dayStart); nextDay.setDate(nextDay.getDate() + 1);
  const schedule = selectedRoom ? getDaySchedule(reservations, selectedRoom.id, dayStart, nextDay.getTime()) : [];
  const mine = reservations.filter((item) => item.userId === userProfile.id && (mineFilter === 'all' || (item.status === 'confirmed' && item.end > now))).sort((a, b) => a.start - b.start);
  const changeQuery = () => { setSearch(null); setError(''); setFeedback(''); };
  const book = (id, start, end) => {
    const result = reserveRoom({ roomId: id, start, end, purpose });
    if (!result.ok) { setError(result.error); setFeedback(''); return; }
    setError(''); setPurpose(''); setFeedback('Reserva confirmada. Você já pode consultá-la na tela inicial.');
  };

  return (
    <div className="space-y-7">
      <div className="flex items-center gap-3">
        <div><h2 className="text-2xl sm:text-3xl font-bold">Solicitar sala</h2><p className="text-base text-gray-600 mt-2">Consulte a disponibilidade e reserve um ambiente para suas atividades.</p></div>
        <HelpButton title="Reservas de salas"><p>Consulte a agenda de uma sala ou encontre salas livres para uma data e intervalo. A reserva é confirmada imediatamente quando não há conflito.</p><p>Os horários seguem o fuso local do navegador. Intervalos consecutivos são permitidos: uma reserva pode começar exatamente quando a anterior termina.</p><p>As reservas e os controles da sua sala aparecem na tela inicial. Os dispositivos ficam disponíveis somente durante o período confirmado. Cancele uma reserva para liberar o intervalo.</p><p>Nesta etapa, todos os usuários ativos podem reservar. As permissões individuais serão definidas posteriormente. As reservas são compartilhadas entre as contas deste navegador e desta origem; ainda não há sincronização com outros computadores.</p></HelpButton>
      </div>

      {reservationsError && <div role="alert" className="bg-red-50 text-red-800 rounded-xl p-4 space-y-3"><p>{reservationsError}</p><button onClick={refreshReservations} className="px-4 py-2 rounded-xl border border-red-300 font-semibold">Tentar novamente</button></div>}
      <section aria-labelledby="availability-title" className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7 space-y-5">
        <h3 id="availability-title" className="text-xl font-bold">Consultar disponibilidade</h3>
        <div role="group" aria-label="Tipo de consulta" className="flex flex-wrap gap-2">
          {[['room', 'Horários de uma sala'], ['time', 'Salas por data e horário']].map(([value, label]) => <button key={value} type="button" aria-pressed={mode === value} onClick={() => { setMode(value); changeQuery(); }} className={`px-4 py-3 rounded-xl border font-semibold ${mode === value ? 'bg-[#086B43] border-[#086B43] text-white' : 'border-gray-300 text-gray-700 hover:bg-[#E9F5EC]'}`}>{label}</button>)}
        </div>
        <form noValidate className="space-y-5" onSubmit={(event) => {
          event.preventDefault(); setError(''); setFeedback('');
          refreshReservations();
          if (!period.date || !Number.isFinite(new Date(`${period.date}T00:00`).getTime()) || period.date < localDateValue(now)) { setError('Escolha uma data válida a partir de hoje.'); return; }
          if (mode === 'room' && !rooms.some((room) => room.id === roomId)) { setError('Selecione uma sala ativa.'); return; }
          const start = new Date(`${period.date}T${period.start}`).getTime();
          const end = new Date(`${period.date}T${period.end}`).getTime();
          if (mode === 'time') {
            const valid = validateReservationInterval(start, end, now);
            if (!valid.ok) { setError(valid.error); return; }
          }
          setSearch({ mode, roomId, date: period.date, start, end });
        }}>
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-4">
            {mode === 'room' && <label className="flex flex-col gap-2 font-semibold md:col-span-1 2xl:col-span-3">Sala<select value={roomId} onChange={(event) => { setRoomId(event.target.value); changeQuery(); }} className={field} required><option value="">Selecione uma sala</option>{sortedRooms.map((room) => <option key={room.id} value={room.id}>{room.name} · {room.floor}</option>)}</select></label>}
            <label className="flex flex-col gap-2 font-semibold">Data<input type="date" value={period.date} min={localDateValue(now)} onChange={(event) => { setPeriod((prev) => ({ ...prev, date: event.target.value })); changeQuery(); }} className={field} required /></label>
            {mode === 'time' && <>
              <label className="flex flex-col gap-2 font-semibold">Início<input type="time" value={period.start} onChange={(event) => { setPeriod((prev) => ({ ...prev, start: event.target.value })); changeQuery(); }} className={field} required /></label>
              <label className="flex flex-col gap-2 font-semibold">Término<input type="time" value={period.end} onChange={(event) => { setPeriod((prev) => ({ ...prev, end: event.target.value })); changeQuery(); }} className={field} required /></label>
            </>}
          </div>
          <button type="submit" disabled={Boolean(reservationsError) || !rooms.length} className={`${button} inline-flex items-center gap-2`}><Search className="w-5 h-5" aria-hidden="true" />Consultar disponibilidade</button>
          {!rooms.length && <p className="text-gray-600">Nenhuma sala ativa disponível para solicitação.</p>}
        </form>
      </section>

      {error && <p role="alert" className="p-4 rounded-xl border border-red-200 bg-red-50 text-red-800">{error}</p>}
      {feedback && <div role="status" className="p-4 rounded-xl bg-[#E9F5EC] text-[#086B43] flex flex-wrap gap-3 items-center justify-between"><p>{feedback}</p><button onClick={() => setCurrentScreen('dashboard')} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#086B43] font-semibold">Ir para a tela inicial<ArrowUpRight className="w-5 h-5" aria-hidden="true" /></button></div>}

      {search && !reservationsError && <section aria-labelledby="availability-results" className="space-y-5">
        <h3 id="availability-results" className="text-xl font-bold">{search.mode === 'room' ? `Agenda de ${selectedRoom?.name || 'sala indisponível'}` : 'Salas disponíveis'}</h3>
        {search.mode === 'room' && selectedRoom && <>
          <p className="text-sm text-gray-600">{selectedRoom.floor} · {new Date(`${search.date}T00:00`).toLocaleDateString('pt-BR')}</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">{schedule.map((slot) => {
            const past = slot.end <= now;
            return <li key={`${slot.start}-${slot.end}`} className={`rounded-xl border p-4 space-y-2 ${slot.available && !past ? 'border-[#A6D9A1] bg-[#E9F5EC]' : 'border-gray-200 bg-gray-50'}`}><p className="font-semibold">{timeValue(slot.start)} – {slot.end === nextDay.getTime() ? '24:00' : timeValue(slot.end)}</p><p className="text-sm text-gray-700">{past ? 'Horário passado' : slot.available ? 'Disponível' : 'Reservado'}</p>{slot.available && !past && <button type="button" className="rounded-lg border border-[#086B43] text-[#086B43] px-3 py-2 text-sm font-semibold" onClick={() => {
              const start = Math.max(slot.start, Math.floor(now / 60000) * 60000);
              const end = slot.end === nextDay.getTime() ? slot.end - 60000 : slot.end;
              setPeriod((prev) => ({ ...prev, start: timeValue(start), end: timeValue(end) })); setError('');
            }}>Usar este intervalo</button>}</li>;
          })}</ul>
        </>}
        {search.mode === 'room' && !selectedRoom ? <p className="text-gray-600">A sala foi desativada. Selecione outra sala e consulte novamente.</p> : <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7 space-y-5">
          <label className="flex flex-col gap-2 font-semibold">Finalidade (opcional)<input value={purpose} maxLength={200} onChange={(event) => setPurpose(event.target.value)} placeholder="Ex.: Aula de desenvolvimento web" className={field} /></label>
          {search.mode === 'room' ? <form noValidate onSubmit={(event) => { event.preventDefault(); book(selectedRoom.id, new Date(`${search.date}T${period.start}`).getTime(), new Date(`${search.date}T${period.end}`).getTime()); }} className="flex flex-wrap items-end gap-4">
            <label className="flex flex-col gap-2 font-semibold">Início<input type="time" value={period.start} onChange={(event) => setPeriod((prev) => ({ ...prev, start: event.target.value }))} className={field} required /></label>
            <label className="flex flex-col gap-2 font-semibold">Término<input type="time" value={period.end} onChange={(event) => setPeriod((prev) => ({ ...prev, end: event.target.value }))} className={field} required /></label>
            <button type="submit" className={button}>Confirmar reserva</button>
          </form> : <>
            <p className="text-sm text-gray-600">{reservationPeriod(search.start, search.end)} · {availableRooms.length} sala(s) disponível(is)</p>
            <ul className="divide-y divide-gray-200">{availableRooms.map((room) => <li key={room.id} className="py-4 flex flex-wrap justify-between items-center gap-4"><div><p className="font-semibold">{room.name}</p><p className="text-sm text-gray-600">{room.floor} · {room.online ? 'Online' : 'Offline'}</p></div><button className={button} onClick={() => book(room.id, search.start, search.end)}>Reservar sala</button></li>)}{!availableRooms.length && <li className="py-5 text-gray-600">Nenhuma sala disponível nesse intervalo. Consulte outro horário.</li>}</ul>
          </>}
        </div>}
      </section>}

      <section aria-labelledby="requests-mine-title" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4"><h3 id="requests-mine-title" className="text-xl font-bold flex items-center gap-2"><CalendarDays className="w-6 h-6 text-[#086B43]" aria-hidden="true" />Minhas solicitações</h3><label className="text-sm text-gray-600 flex items-center gap-2">Exibir<select value={mineFilter} onChange={(event) => setMineFilter(event.target.value)} className={field}><option value="upcoming">Em andamento e futuras</option><option value="all">Todas</option></select></label></div>
        {!reservationsError && <ul className="bg-white border border-gray-200 rounded-2xl divide-y divide-gray-200">{mine.map((item) => <li key={item.id} className="p-5 flex flex-wrap items-center justify-between gap-4"><div><p className="font-semibold">{item.roomName} · {item.floor}</p><p className="text-sm text-gray-600 flex flex-wrap items-center gap-2 mt-1"><Clock className="w-4 h-4" aria-hidden="true" />{reservationPeriod(item.start, item.end)}</p>{item.purpose && <p className="text-sm text-gray-600 mt-1">{item.purpose}</p>}<p className="text-sm font-semibold text-[#086B43] mt-2">{item.status === 'cancelled' ? 'Cancelada' : item.end <= now ? 'Encerrada' : item.start <= now ? 'Em andamento' : 'Confirmada'}</p></div>{item.status === 'confirmed' && item.end > now && <button onClick={() => { const result = cancelMyReservation(item.id); if (!result.ok) setError(result.error); else { setError(''); setFeedback('Reserva cancelada. O intervalo foi liberado.'); } }} className="rounded-xl border border-red-200 text-red-700 font-semibold px-4 py-2 hover:bg-red-50">Cancelar reserva</button>}</li>)}{!mine.length && <li className="p-6 text-gray-600">Nenhuma reserva encontrada.</li>}</ul>}
      </section>
    </div>
  );
}
