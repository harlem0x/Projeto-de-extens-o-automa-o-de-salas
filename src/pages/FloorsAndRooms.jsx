import React, { useMemo, useState } from 'react';
import { Layers, Search } from 'lucide-react';
import { useAutomation } from '../context/automationState';
import HelpButton from '../components/ui/HelpButton';
import { FLOORS } from '../services/iotApiService';
import { ROOM_TYPES } from '../services/roomRegistry';
import RoomControlsTable from '../components/devices/RoomControlsTable';

const collator = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' });

export default function FloorsAndRooms() {
  const {
    rooms, selectedFloor, setSelectedFloor, roomSearchQuery, setRoomSearchQuery,
  } = useAutomation();
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name-asc');
  const filteredRooms = useMemo(() => rooms.filter((room) => (
    (selectedFloor === 'all' || room.floor === selectedFloor) &&
    room.name.toLocaleLowerCase('pt-BR').includes(roomSearchQuery.trim().toLocaleLowerCase('pt-BR')) &&
    (statusFilter === 'all' || (statusFilter === 'online' ? room.online : !room.online))
  )).sort((a, b) => {
    const [key, direction] = sortBy.split('-');
    const nameOrder = collator.compare(a.name, b.name);
    const floorOrder = FLOORS.indexOf(a.floor) - FLOORS.indexOf(b.floor);
    let order = nameOrder;
    if (key === 'floor') order = floorOrder;
    if (key === 'type') order = collator.compare(
      ROOM_TYPES.find((type) => type.value === a.type)?.label || '',
      ROOM_TYPES.find((type) => type.value === b.type)?.label || ''
    );
    if (key === 'status') order = Number(b.online) - Number(a.online);
    return order * (direction === 'desc' ? -1 : 1) || nameOrder || floorOrder || collator.compare(a.id, b.id);
  }), [rooms, selectedFloor, roomSearchQuery, statusFilter, sortBy]);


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
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4">
          <label className="flex flex-col gap-2 text-sm text-gray-600">Buscar sala
            <span className="relative block">
            <Search aria-hidden="true" className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="search" value={roomSearchQuery} onChange={(event) => setRoomSearchQuery(event.target.value)} placeholder="Buscar sala ou laboratório..." className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-200 text-base focus:outline-none focus:ring-2 focus:ring-[#086B43]" />
            </span>
          </label>
          <label className="flex flex-col gap-2 text-sm text-gray-600">Status
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-[#086B43]">
              <option value="all">Todos</option><option value="online">Online</option><option value="offline">Offline</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm text-gray-600">Ordenar por
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-[#086B43]">
              <option value="name-asc">Nome: A–Z</option>
              <option value="name-desc">Nome: Z–A</option>
              <option value="floor-asc">Andar: menor para maior</option>
              <option value="floor-desc">Andar: maior para menor</option>
              <option value="type-asc">Tipo: A–Z</option>
              <option value="type-desc">Tipo: Z–A</option>
              <option value="status-asc">Online primeiro</option>
              <option value="status-desc">Offline primeiro</option>
            </select>
          </label>
        </div>
      </section>

      <div className="flex flex-wrap justify-between items-center gap-2">
        <p className="text-base font-semibold text-[#26352E]">{filteredRooms.length} ambiente(s) · {selectedFloor === 'all' ? 'Todos os andares' : selectedFloor}</p>
        <HelpButton title="Comandos dos ambientes">
          <p>Os switches controlam os equipamentos da sala. Porta ativada significa aberta; desativada significa fechada.</p>
          <p>Ambientes offline não recebem comandos. Nas ações em lote, as falhas de conexão são registradas no histórico.</p>
          <p>As alterações da simulação são sincronizadas com o dashboard.</p>
        </HelpButton>
      </div>

      <RoomControlsTable rooms={filteredRooms} />
    </div>
  );
}
