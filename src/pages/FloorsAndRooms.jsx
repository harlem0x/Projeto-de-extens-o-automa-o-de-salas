import React, { useMemo, useState } from 'react';
import { Layers, Search, DoorOpen, Lightbulb, Snowflake, Power, ArrowUpRight } from 'lucide-react';
import { useAutomation } from '../context/AutomationContext';
import { FLOORS } from '../services/iotApiService';
import { shouldActivateRoomDevices } from '../services/roomCommands';
import StatusBadge from '../components/ui/StatusBadge';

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

export default function FloorsAndRooms() {
  const {
    rooms, selectedFloor, setSelectedFloor, roomSearchQuery, setRoomSearchQuery,
    openRoomControl, executeRoomCommands, loadingAction
  } = useAutomation();
  const [statusFilter, setStatusFilter] = useState('all');
  const filteredRooms = useMemo(() => rooms.filter((room) => (
    (selectedFloor === 'all' || room.floor === selectedFloor) &&
    room.name.toLocaleLowerCase('pt-BR').includes(roomSearchQuery.trim().toLocaleLowerCase('pt-BR')) &&
    (statusFilter === 'all' || (statusFilter === 'online' ? room.online : !room.online))
  )), [rooms, selectedFloor, roomSearchQuery, statusFilter]);

  const toggleColumn = (key) => executeRoomCommands(
    filteredRooms.map((room) => room.id), key, shouldActivateRoomDevices(filteredRooms, key)
  );

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#26352E]">Controles dos ambientes</h2>
        <p className="text-base text-gray-500 mt-1">Controle cada sala ou use o título da coluna para alternar os dispositivos em lote.</p>
      </div>

      <section aria-label="Filtros de ambientes" className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-gray-600"><Layers className="w-4 h-4 text-[#086B43]" />Filtrar por andar</div>
        <div className="flex flex-wrap gap-2">
          {[['all', 'Todos os andares'], ...FLOORS.map((name) => [name, name])].map(([value, label]) => (
            <button key={value} type="button" aria-pressed={selectedFloor === value} onClick={() => setSelectedFloor(value)} className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${selectedFloor === value ? 'bg-[#086B43] border-[#086B43] text-white' : 'border-gray-200 text-gray-600 hover:bg-[#E9F5EC]'}`}>{label}</button>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <label className="relative flex-1">
            <span className="sr-only">Buscar sala</span>
            <Search aria-hidden="true" className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="search" value={roomSearchQuery} onChange={(event) => setRoomSearchQuery(event.target.value)} placeholder="Buscar sala ou laboratório..." className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-200 text-base focus:outline-none focus:ring-2 focus:ring-[#086B43]" />
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-600">Status
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-[#086B43]">
              <option value="all">Todos</option><option value="online">Online</option><option value="offline">Offline</option>
            </select>
          </label>
        </div>
      </section>

      <div className="flex flex-wrap justify-between items-center gap-2">
        <p className="text-base font-semibold text-[#26352E]">{filteredRooms.length} ambiente(s) · {selectedFloor === 'all' ? 'Todos os andares' : selectedFloor}</p>
        <span className="text-sm text-gray-500">Simulação IoT · alterações sincronizadas com o dashboard</span>
      </div>
      <div id="bulk-controls-help" className="bg-[#E9F5EC] border border-[#A6D9A1]/60 rounded-xl p-4 sm:p-5 space-y-2">
        <p className="text-base font-semibold text-[#086B43]">Duplo clique no título para controlar uma coluna inteira</p>
        <p className="text-sm text-gray-700 leading-relaxed">Se todos os dispositivos disponíveis estiverem ativos, desativa todos. Caso contrário, ativa todos. No teclado, use Enter ou Espaço com o título focado.</p>
        <p className="text-sm text-gray-700">Porta ativa = aberta. Geral controla os três dispositivos da sala.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
          <table className="controls-table w-full table-fixed text-base">
            <caption className="sr-only">Dispositivos das salas filtradas por andar, busca e status. Ambientes offline mantêm o último estado conhecido.</caption>
            <thead className="bg-[#F5F7F6] border-b border-gray-200">
              <tr>
                <th scope="col" className="text-left px-1 sm:px-4 lg:px-5 py-5 text-base font-bold text-[#26352E]">Sala</th>
                {COLUMNS.map(({ key, label, icon: Icon }) => {
                  const action = shouldActivateRoomDevices(filteredRooms, key) ? 'ativar' : 'desativar';
                  return (
                  <th key={key} scope="col" className="px-0.5 sm:px-2 lg:px-4 py-5 text-center">
                    <button type="button" disabled={!filteredRooms.length || Boolean(loadingAction)} onDoubleClick={() => toggleColumn(key)} onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        if (!event.repeat) toggleColumn(key);
                      }
                    }} aria-label={`${label}: ${action} em todas as salas filtradas`} aria-describedby="bulk-controls-help" title={`Duplo clique para ${action} ${label.toLowerCase()} nas salas filtradas`} className="inline-flex flex-col items-center gap-2 rounded-xl w-full min-w-0 px-0.5 sm:px-2 py-3 text-[#086B43] hover:bg-[#E9F5EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#086B43] disabled:opacity-40 disabled:cursor-not-allowed select-none">
                      <span className="flex flex-wrap items-center justify-center gap-2 text-base font-bold"><Icon aria-hidden="true" className="hidden sm:block w-4 h-4 shrink-0" />{label}</span>
                      <span className="hidden sm:block text-sm font-normal text-gray-500">2 cliques: {action} todos</span>
                    </button>
                  </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredRooms.map((room) => (
                <tr key={room.id} className="hover:bg-[#F5F7F6]/60 transition-colors">
                  <th scope="row" className="px-1 sm:px-4 lg:px-5 py-5 text-left font-normal">
                    <button type="button" onClick={() => openRoomControl(room)} className="text-base font-semibold text-[#26352E] hover:text-[#086B43] flex items-center gap-1 w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#086B43] rounded" title="Abrir detalhes do ambiente">{room.name}<ArrowUpRight aria-hidden="true" className="hidden sm:block w-3.5 h-3.5 shrink-0 text-gray-500" /></button>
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
                        <DeviceSwitch checked={checked} partial={partial} status={status} label={`${column.label} — ${room.name} — ${room.floor}`} disabled={!room.online || Boolean(loadingAction)} onChange={(event) => executeRoomCommands([room.id], column.key, event.target.checked)} />
                      </td>
                    );
                  })}
                </tr>
              ))}
              {!filteredRooms.length && <tr><td colSpan={5} className="text-center px-5 py-12 text-gray-500">Nenhum ambiente encontrado. Ajuste os filtros ou a busca.</td></tr>}
            </tbody>
          </table>
        <p className="px-5 py-3 border-t border-gray-100 text-sm text-gray-500">Ambientes offline não recebem comandos. Nas ações em lote, as falhas de conexão são registradas no histórico. Geral em amarelo indica dispositivos em estados diferentes.</p>
      </div>
    </div>
  );
}
