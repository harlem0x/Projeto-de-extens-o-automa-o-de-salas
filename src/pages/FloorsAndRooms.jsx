import React, { useState, useMemo } from 'react';
import { Layers, Search, X, ChevronRight } from 'lucide-react';
import { useAutomation } from '../context/AutomationContext';
import { FLOORS } from '../services/iotApiService';
import RoomTypeIcon from '../components/ui/RoomTypeIcon';
import StatusBadge from '../components/ui/StatusBadge';

export default function FloorsAndRooms() {
  const {
    rooms,
    selectedFloor,
    setSelectedFloor,
    roomSearchQuery,
    setRoomSearchQuery,
    openRoomControl
  } = useAutomation();

  const [roomStatusFilter, setRoomStatusFilter] = useState('all'); // 'all' | 'online' | 'offline'

  // Ambientes filtrados para o andar selecionado na Tela 4
  const floorRooms = useMemo(() => {
    return rooms.filter((room) => {
      const matchesFloor = room.floor === selectedFloor;
      const matchesSearch = room.name
        .toLowerCase()
        .includes(roomSearchQuery.trim().toLowerCase());
      const matchesStatus =
        roomStatusFilter === 'all' ||
        (roomStatusFilter === 'online' && room.online) ||
        (roomStatusFilter === 'offline' && !room.online);
      return matchesFloor && matchesSearch && matchesStatus;
    });
  }, [rooms, selectedFloor, roomSearchQuery, roomStatusFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#26352E]">
          Controles dos ambientes
        </h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Selecione o andar e o ambiente que deseja controlar.
        </p>
      </div>

      {/* Cards de Seleção dos 4 Andares (fiel à Tela 4 da referência) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {FLOORS.map((floorName) => {
          const isSelected = selectedFloor === floorName;
          return (
            <button
              key={floorName}
              onClick={() => setSelectedFloor(floorName)}
              className={`rounded-2xl p-4 border text-center transition-all flex flex-col items-center justify-center ${
                isSelected
                  ? 'bg-[#E9F5EC] border-2 border-[#086B43] shadow-sm'
                  : 'bg-white border-gray-200 hover:border-[#086B43]/50 hover:bg-[#F5F7F6]/60'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 ${
                  isSelected
                    ? 'bg-[#086B43] text-white'
                    : 'bg-[#E9F5EC] text-[#086B43]'
                }`}
              >
                <Layers className="w-5 h-5" />
              </div>
              <span
                className={`text-sm font-bold ${
                  isSelected ? 'text-[#086B43]' : 'text-[#26352E]'
                }`}
              >
                {floorName}
              </span>
            </button>
          );
        })}
      </div>

      {/* Cabeçalho da Lista de Ambientes do Andar + Busca */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-[#26352E]">
            Ambientes do {selectedFloor}
          </h3>

          <div className="flex items-center gap-1.5 text-xs">
            {['all', 'online', 'offline'].map((st) => (
              <button
                key={st}
                onClick={() => setRoomStatusFilter(st)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  roomStatusFilter === st
                    ? 'bg-[#086B43] text-white'
                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {st === 'all'
                  ? 'Todos'
                  : st === 'online'
                  ? 'Online'
                  : 'Offline'}
              </button>
            ))}
          </div>
        </div>

        {/* Barra de Pesquisa por Sala ou Laboratório */}
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={roomSearchQuery}
            onChange={(e) => setRoomSearchQuery(e.target.value)}
            placeholder="Busque por sala ou laboratório..."
            className="w-full pl-11 pr-10 py-3 rounded-xl border border-gray-200 bg-white text-sm text-[#26352E] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#086B43]"
          />
          {roomSearchQuery && (
            <button
              onClick={() => setRoomSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Grid de Ambientes (2 colunas no desktop como na Tela 4 da referência, 1 coluna no mobile) */}
      {floorRooms.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center">
          <p className="text-sm font-semibold text-[#26352E]">
            Nenhum ambiente encontrado no {selectedFloor}.
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Verifique o termo pesquisado ou limpe os filtros ativos.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {floorRooms.map((room) => (
            <button
              key={room.id}
              onClick={() => openRoomControl(room)}
              className="group bg-white hover:bg-[#F5F7F6]/60 rounded-xl px-4 py-3.5 border border-gray-200 hover:border-[#086B43] shadow-sm hover:shadow transition-all flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <RoomTypeIcon type={room.type} />
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-[#26352E] group-hover:text-[#086B43] transition-colors truncate">
                    {room.name}
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-0.5 flex items-center gap-2">
                    <span>Luz: {room.light ? 'Ligada' : 'Desl.'}</span>
                    <span>•</span>
                    <span>Porta: {room.doorOpen ? 'Aberta' : 'Fechada'}</span>
                    <span>•</span>
                    <span>AC: {room.acOn ? `${room.acTemp}°C` : 'Desl.'}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <StatusBadge
                  status={room.online ? 'Online' : 'Offline'}
                  size="md"
                />
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#086B43] group-hover:translate-x-0.5 transition-all" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
