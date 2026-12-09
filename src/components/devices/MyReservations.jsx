import React, { useState } from 'react';
import { CalendarDays, ArrowUpRight } from 'lucide-react';
import { useAutomation } from '../../context/automationState';
import HelpButton from '../ui/HelpButton';
import RoomControlsTable from './RoomControlsTable';
import useCurrentTime from '../../hooks/useCurrentTime';
import { canControlReservation } from '../../services/reservations';
import { reservationPeriod } from '../../services/reservationDates';

export default function MyReservations({ showRequestButton = true }) {
  const { reservations, reservationsError, rooms, userProfile, setCurrentScreen, executeReservationCommand, cancelMyReservation } = useAutomation();
  const now = useCurrentTime();
  const [error, setError] = useState('');
  const mine = reservations.filter((item) => item.userId === userProfile.id && item.status === 'confirmed' && item.end > now).sort((a, b) => a.start - b.start);
  return (
    <section aria-labelledby="my-reservations-title" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2"><CalendarDays className="w-6 h-6 text-[#086B43]" aria-hidden="true" /><h3 id="my-reservations-title" className="text-xl font-bold">Minhas reservas</h3><HelpButton title="Controles da sala reservada"><p>Suas reservas confirmadas aparecem aqui. Os controles são liberados no início do período e bloqueados ao final ou no cancelamento.</p><p>Cada tabela mostra somente a sala daquela reserva. Os estados são compartilhados com os demais controles. Salas desativadas ou offline não recebem comandos.</p></HelpButton></div>
        {showRequestButton && <button onClick={() => setCurrentScreen('reservation-request')} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#086B43] text-white font-semibold">Solicitar sala<ArrowUpRight className="w-5 h-5" aria-hidden="true" /></button>}
      </div>
      {error && <p role="alert" className="p-4 rounded-xl bg-red-50 text-red-800">{error}</p>}
      {reservationsError ? <p role="alert" className="p-4 rounded-xl bg-red-50 text-red-800">{reservationsError}</p> : mine.length ? mine.map((item) => {
        const room = rooms.find((candidate) => candidate.id === item.roomId);
        const canControl = canControlReservation(item, userProfile.id, room, now);
        return (
          <article key={item.id} className="space-y-3 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
            <div className="flex flex-wrap justify-between items-center gap-3"><div><h4 className="text-lg font-bold">{item.roomName} · {item.floor}</h4><p className="text-sm text-gray-600 mt-1">{reservationPeriod(item.start, item.end)}</p>{item.purpose && <p className="text-sm text-gray-600 mt-1">{item.purpose}</p>}</div><span className={`rounded-full px-3 py-1 text-sm font-semibold ${canControl ? 'bg-[#E9F5EC] text-[#086B43]' : 'bg-gray-100 text-gray-700'}`}>{!room ? 'Sala desativada' : canControl ? 'Em andamento' : 'Agendada'}</span></div>
            {room ? <RoomControlsTable rooms={[room]} disabled={!canControl} allowRoomDetails={false} onCommand={(_ids, command, enabled) => executeReservationCommand(item.id, command, enabled)} /> : <p className="text-sm text-gray-600">Esta sala foi desativada. Cancele a reserva para liberar o intervalo e solicite outro ambiente.</p>}
            <div className="flex justify-end"><button onClick={() => { const result = cancelMyReservation(item.id); setError(result.ok ? '' : result.error); }} className="px-4 py-2 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 font-semibold">Cancelar reserva</button></div>
          </article>
        );
      }) : <p className="bg-white border border-gray-200 rounded-xl p-5 text-gray-600">Você ainda não tem reservas em andamento ou futuras.</p>}
    </section>
  );
}
