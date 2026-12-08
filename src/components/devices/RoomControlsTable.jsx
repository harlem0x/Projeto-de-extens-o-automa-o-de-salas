import React from 'react';
import { DoorOpen, Lightbulb, Snowflake, Power, ArrowUpRight } from 'lucide-react';
import { useAutomation } from '../../context/automationState';
import HelpButton from '../ui/HelpButton';
import StatusBadge from '../ui/StatusBadge';
import { shouldActivateRoomDevices } from '../../services/roomCommands';

const COLUMNS = [
  { key: 'door', field: 'doorOpen', label: 'Porta', icon: DoorOpen, on: 'Aberta', off: 'Fechada' },
  { key: 'light', field: 'light', label: 'Iluminação', icon: Lightbulb, on: 'Ligada', off: 'Desligada' },
  { key: 'ac', field: 'acOn', label: 'Ar condicionado', icon: Snowflake, on: 'Ligado', off: 'Desligado' },
  { key: 'general', label: 'Geral', icon: Power, on: 'Tudo ativo', off: 'Tudo desativado' }
];

function DeviceSwitch({ checked, label, status, disabled, partial, onChange }) {
  return (
    <label className={`inline-flex flex-col items-center justify-center gap-2 min-w-0 w-full min-h-20 py-3 ${disabled ? 'cursor-not-allowed opacity-75' : 'cursor-pointer'}`}>
      <input type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={onChange} aria-label={label} className="peer sr-only" />
      <span aria-hidden="true" className={`relative block w-12 h-7 sm:w-14 sm:h-8 shrink-0 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#086B43] peer-focus-visible:ring-offset-4 ${checked ? 'bg-[#16834F]' : partial ? 'bg-amber-600' : 'bg-gray-500'}`}>
        <span className={`absolute top-1 left-1 w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full shadow-sm transition-transform ${checked ? 'translate-x-5 sm:translate-x-6' : partial ? 'translate-x-2.5 sm:translate-x-3' : ''}`} />
      </span>
      <span className="text-sm text-gray-600 break-words">{status}</span>
    </label>
  );
}

export default function RoomControlsTable({ rooms, onCommand, disabled = false, allowRoomDetails = true }) {
  const { openRoomControl, executeRoomCommands, loadingAction } = useAutomation();
  const sendCommand = onCommand || executeRoomCommands;
  const toggleColumn = (key) => sendCommand(rooms.map((room) => room.id), key, shouldActivateRoomDevices(rooms, key));
  return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
          <table className="controls-table w-full table-fixed text-base">
            <caption className="sr-only">Dispositivos das salas filtradas por andar, busca e status. Ambientes offline mantêm o último estado conhecido.</caption>
            <thead className="bg-[#F5F7F6] border-b border-gray-200">
              <tr>
                <th scope="col" className="text-left px-1 sm:px-4 lg:px-5 py-5 text-base font-bold text-[#26352E]">Sala</th>
                {COLUMNS.map(({ key, label, icon: Icon }) => {
                  const action = shouldActivateRoomDevices(rooms, key) ? 'ativar' : 'desativar';
                  return (
                  <th key={key} scope="col" className="px-0.5 sm:px-2 lg:px-4 py-5 text-center">
                    <button type="button" disabled={!rooms.length || (Boolean(loadingAction) || disabled)} onDoubleClick={() => toggleColumn(key)} onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        if (!event.repeat) toggleColumn(key);
                      }
                    }} aria-label={`${label}: ${action} em todas as salas filtradas`} title={`Duplo clique para ${action} ${label.toLowerCase()} nas salas filtradas`} className="inline-flex flex-col items-center gap-2 rounded-xl w-full min-w-0 px-0.5 sm:px-2 py-3 text-[#086B43] hover:bg-[#E9F5EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#086B43] disabled:opacity-40 disabled:cursor-not-allowed select-none">
                      <span className="flex flex-wrap items-center justify-center gap-2 text-base font-bold"><Icon aria-hidden="true" className="hidden sm:block w-4 h-4 shrink-0" />{label}</span>
                    </button>
                    <HelpButton title={`${label}: comandos individuais e em lote`}>
                      <p>Dê dois cliques no título da coluna para alternar os dispositivos das salas filtradas. Se todos os disponíveis estiverem ativos, desativa todos; caso contrário, ativa todos.</p>
                      <p>Pelo teclado, foque o título e pressione Enter ou Espaço. A próxima ação desta coluna é {action} todos.</p>
                      {key === 'door' && <p>Porta ativa significa aberta. Desativar fecha a porta.</p>}
                      {key === 'general' && <p>Geral controla porta, iluminação e ar-condicionado juntos. Amarelo e o texto Parcial indicam dispositivos em estados diferentes.</p>}
                    </HelpButton>
                  </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rooms.map((room) => (
                <tr key={room.id} className="hover:bg-[#F5F7F6]/60 transition-colors">
                  <th scope="row" className="px-1 sm:px-4 lg:px-5 py-5 text-left font-normal">
                    <button type="button" disabled={!allowRoomDetails} onClick={() => openRoomControl(room)} className="text-base font-semibold text-[#26352E] hover:text-[#086B43] flex items-center gap-1 w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#086B43] rounded" title="Abrir detalhes do ambiente">{room.name}{allowRoomDetails && <ArrowUpRight aria-hidden="true" className="hidden sm:block w-3.5 h-3.5 shrink-0 text-gray-500" />}</button>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5"><span className="text-sm text-gray-500">{room.floor}</span><StatusBadge status={room.online ? 'Online' : 'Offline'} size="xs" /></div>
                  </th>
                  {COLUMNS.map((column) => {
                    const allOn = room.doorOpen && room.light && room.acOn;
                    const anyOn = room.doorOpen || room.light || room.acOn;
                    const checked = column.key === 'general' ? allOn : room[column.field];
                    const partial = column.key === 'general' && anyOn && !allOn;
                    const status = !room.online ? 'Offline' : partial ? 'Parcial' : checked ? column.on : column.off;
                    return (
                      <td key={column.key} className={`px-0.5 sm:px-2 lg:px-3 py-3 text-center ${column.key === 'general' ? 'bg-[#E9F5EC]/25' : ''}`}>
                        <DeviceSwitch checked={checked} partial={partial} status={status} label={`${column.label} — ${room.name} — ${room.floor}`} disabled={!room.online || Boolean(loadingAction) || disabled} onChange={(event) => sendCommand([room.id], column.key, event.target.checked)} />
                      </td>
                    );
                  })}
                </tr>
              ))}
              {!rooms.length && <tr><td colSpan={5} className="text-center px-5 py-12 text-gray-500">Nenhum ambiente encontrado. Ajuste os filtros ou a busca.</td></tr>}
            </tbody>
          </table>
      </div>
  );
}
