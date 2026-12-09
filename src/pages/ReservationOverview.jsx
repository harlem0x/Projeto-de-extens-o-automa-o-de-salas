import React, { useState } from 'react';
import { CalendarDays, Plus, RefreshCw, Search, Clock } from 'lucide-react';
import { useAutomation } from '../context/automationState';
import HelpButton from '../components/ui/HelpButton';
import useCurrentTime from '../hooks/useCurrentTime';
import { FLOORS } from '../services/iotApiService';
import { reservationPeriod } from '../services/reservationDates';
import { visibleReservations, filterReservationOverview, reservationPhase } from '../services/reservationViews';

const field = 'w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#086B43]';
const LABELS = { scheduled: 'Agendada', 'in-use': 'Em uso', ended: 'Encerrada', cancelled: 'Cancelada' };

export default function ReservationOverview() {
  const { reservations, reservationsError, refreshReservations, userProfile, allRooms, registeredUsers, can, setCurrentScreen } = useAutomation();
  const now = useCurrentTime();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('active');
  const [date, setDate] = useState('');
  const [floor, setFloor] = useState('all');
  const visible = visibleReservations(reservations, userProfile, now);
  const filtered = filterReservationOverview(visible, { query, status, date, floor }, now);
  if (!can('manageReservations')) return <p role="alert">Você não tem permissão para acompanhar todas as solicitações.</p>;

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><div className="flex items-center gap-2"><h2 className="text-2xl sm:text-3xl font-bold">Solicitação de sala</h2><HelpButton title="Acompanhamento de solicitações"><p>Esta visão administrativa acompanha os agendamentos de todos os usuários. Por padrão, mostra somente reservas agendadas ou em uso.</p><p>Use os filtros para consultar também reservas encerradas e canceladas. A data considera qualquer reserva que ocupe parte daquele dia.</p><p>O botão Nova solicitação abre a página de consulta de disponibilidade e reserva. O acompanhamento não concede controle sobre a reserva de outro usuário.</p></HelpButton></div><p className="text-base text-gray-600 mt-2">Acompanhe as solicitações e os agendamentos de todos os usuários.</p></div>
        {can('reservations') && <button onClick={() => setCurrentScreen('reservation-request')} className="inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-[#086B43] text-white font-semibold hover:bg-[#16834F]"><Plus className="w-5 h-5" aria-hidden="true" />Nova solicitação</button>}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" aria-label="Resumo das solicitações">
        {[['Total registrado', visible.length], ['Agendadas', visible.filter((item) => reservationPhase(item, now) === 'scheduled').length], ['Em uso', visible.filter((item) => reservationPhase(item, now) === 'in-use').length]].map(([label, count]) => <div key={label} className="rounded-2xl border border-gray-200 bg-white p-5"><p className="text-sm text-gray-600">{label}</p><p className="text-3xl font-bold text-[#086B43] mt-2">{reservationsError ? '—' : count}</p></div>)}
      </div>
      <section aria-label="Filtros das solicitações" className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-4 rounded-2xl border border-gray-200 bg-white p-5">
        <label className="flex flex-col gap-2 text-sm font-semibold">Buscar solicitação<span className="relative"><Search aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Sala, solicitante ou finalidade" className={`${field} pl-11`} /></span></label>
        <label className="flex flex-col gap-2 text-sm font-semibold">Situação<select value={status} onChange={(event) => setStatus(event.target.value)} className={field}><option value="active">Agendadas e em uso</option><option value="scheduled">Agendadas</option><option value="in-use">Em uso</option><option value="ended">Encerradas</option><option value="cancelled">Canceladas</option><option value="all">Todas</option></select></label>
        <label className="flex flex-col gap-2 text-sm font-semibold">Data<input type="date" value={date} onChange={(event) => setDate(event.target.value)} className={field} /></label>
        <label className="flex flex-col gap-2 text-sm font-semibold">Andar<select value={floor} onChange={(event) => setFloor(event.target.value)} className={field}><option value="all">Todos os andares</option>{FLOORS.map((name) => <option key={name} value={name}>{name}</option>)}</select></label>
      </section>
      <div className="flex flex-wrap justify-between items-center gap-3"><p className="text-sm text-gray-600" role="status">{filtered.length} solicitação(ões) encontrada(s)</p><div className="flex flex-wrap gap-2"><button onClick={() => { setQuery(''); setStatus('active'); setDate(''); setFloor('all'); }} className="rounded-xl border border-gray-300 px-4 py-2 text-gray-700 font-semibold">Limpar filtros</button><button onClick={refreshReservations} className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-4 py-2 text-[#086B43] font-semibold"><RefreshCw className="w-5 h-5" aria-hidden="true" />Atualizar</button></div></div>
      {reservationsError ? <p role="alert" className="rounded-xl bg-red-50 text-red-800 p-4">{reservationsError}</p> : <section aria-labelledby="all-requests-title" className="space-y-4">
        <h3 id="all-requests-title" className="flex items-center gap-2 text-xl font-bold"><CalendarDays className="w-6 h-6 text-[#086B43]" aria-hidden="true" />Agendamentos de sala</h3>
        <ul className="rounded-2xl border border-gray-200 bg-white divide-y divide-gray-200">{filtered.map((item) => {
          const phase = reservationPhase(item, now);
          const room = allRooms.find((entry) => entry.id === item.roomId);
          const owner = registeredUsers.find((entry) => entry.id === item.userId);
          return <li key={item.id} className="p-5 sm:p-6 flex flex-wrap items-start justify-between gap-4"><div className="min-w-0 flex-1"><h4 className="text-lg font-bold break-words">{item.roomName} · {item.floor}</h4><p className="mt-2 text-sm text-gray-700 flex flex-wrap items-center gap-2"><Clock className="w-4 h-4" aria-hidden="true" />{reservationPeriod(item.start, item.end)}</p><p className="text-base mt-2 break-words"><span className="font-semibold">Solicitante:</span> {owner?.name || item.userName}{item.userId === userProfile.id ? ' (você)' : ''}</p>{item.purpose && <p className="text-sm text-gray-600 mt-1 break-words">{item.purpose}</p>}{(!room || room.active === false) && <p className="text-sm text-amber-800 mt-2">Sala desativada ou indisponível no cadastro.</p>}</div><span className={`rounded-full px-3 py-1 text-sm font-semibold ${phase === 'in-use' ? 'bg-[#E9F5EC] text-[#086B43]' : phase === 'scheduled' ? 'bg-blue-50 text-blue-800' : 'bg-gray-100 text-gray-700'}`}>{LABELS[phase]}</span></li>;
        })}{!filtered.length && <li className="p-8 text-center text-gray-600">Nenhuma solicitação encontrada para os filtros selecionados.</li>}</ul>
      </section>}
    </div>
  );
}
