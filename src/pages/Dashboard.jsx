import React from 'react';
import {
  Activity,
  ChevronRight,
  Layers,
  History,
  Lightbulb,
  DoorClosed,
  Snowflake,
  Clock,
  RefreshCw
} from 'lucide-react';
import { useAutomation } from '../context/AutomationContext';
import { FLOORS, getCurrentTimestamp } from '../services/iotApiService';
import RoomTypeIcon from '../components/ui/RoomTypeIcon';
import StatusBadge from '../components/ui/StatusBadge';

export default function Dashboard() {
  const {
    rooms,
    metrics,
    lastSync,
    setLastSync,
    setCurrentScreen,
    openFloorEnvironments,
    openRoomControl,
    showToast
  } = useAutomation();

  return (
    <div className="space-y-7">
      {/* Seção: Selecione o andar */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-lg sm:text-xl font-bold text-[#26352E]">
            Selecione o andar
          </h2>
          <span className="text-xs text-gray-500 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-[#086B43]" />
            Clique em um andar para gerenciar suas salas e laboratórios
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {FLOORS.map((floorName) => {
            const roomsInFloor = rooms.filter((r) => r.floor === floorName);
            const activeCount = roomsInFloor.filter(
              (r) => r.light || r.acOn
            ).length;
            const offlineInFloor = roomsInFloor.filter((r) => !r.online).length;

            return (
              <button
                key={floorName}
                onClick={() => openFloorEnvironments(floorName)}
                className="group bg-white hover:bg-[#F5F7F6]/70 rounded-2xl p-5 border border-gray-200/90 hover:border-[#086B43] shadow-sm hover:shadow-md transition-all text-center relative flex flex-col items-center"
              >
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#086B43] group-hover:translate-x-0.5 transition-all absolute right-4 top-1/2 -translate-y-1/2" />

                <div className="w-12 h-12 rounded-xl bg-[#E9F5EC] group-hover:bg-[#086B43] text-[#086B43] group-hover:text-white flex items-center justify-center transition-colors mb-3">
                  <Layers className="w-6 h-6" />
                </div>

                <h3 className="text-base font-bold text-[#26352E] group-hover:text-[#086B43] transition-colors">
                  {floorName}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Salas e Laboratórios
                </p>

                <div className="mt-3 pt-2.5 border-t border-gray-100 w-full flex items-center justify-center gap-2 text-[11px] font-medium text-gray-600">
                  <span>{roomsInFloor.length} ambientes</span>
                  <span>•</span>
                  {offlineInFloor > 0 ? (
                    <span className="text-red-600 font-semibold">
                      {offlineInFloor} offline
                    </span>
                  ) : (
                    <span className="text-[#086B43] font-semibold">
                      {activeCount} ativos
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Seção: Resumo geral + Status do sistema */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-lg sm:text-xl font-bold text-[#26352E]">
            Resumo geral
          </h2>
          <button
            onClick={() => setCurrentScreen('history')}
            className="text-xs font-semibold text-[#086B43] hover:text-[#16834F] flex items-center gap-1"
          >
            <History className="w-3.5 h-3.5" />
            Ver histórico completo de ações
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
          {/* Card 1: Iluminação */}
          <div className="bg-white rounded-2xl p-5 border border-gray-200/90 shadow-sm flex flex-col justify-between">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-[#E9F5EC] text-[#086B43] flex items-center justify-center mb-3">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#26352E]">Iluminação</h3>
            </div>

            <div className="mt-4 space-y-2.5 border-t border-gray-100 pt-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#26352E] font-medium">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#E9F5EC] border border-[#086B43] flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#086B43]" />
                  </span>
                  {metrics.lightsOn} ligadas
                </span>
                <span className="text-[11px] font-semibold text-[#086B43] bg-[#E9F5EC] px-2 py-0.5 rounded-full">
                  {metrics.total ? Math.round((metrics.lightsOn / metrics.total) * 100) : 0}%
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-gray-500 font-medium">
                  <span className="w-3.5 h-3.5 rounded-full bg-gray-100 border border-gray-400 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                  </span>
                  {metrics.lightsOff} desligadas
                </span>
                <span className="text-[11px] text-gray-400">
                  {metrics.total ? Math.round((metrics.lightsOff / metrics.total) * 100) : 0}%
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Portas */}
          <div className="bg-white rounded-2xl p-5 border border-gray-200/90 shadow-sm flex flex-col justify-between">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-[#E9F5EC] text-[#086B43] flex items-center justify-center mb-3">
                <DoorClosed className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#26352E]">Portas</h3>
            </div>

            <div className="mt-4 space-y-2.5 border-t border-gray-100 pt-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#26352E] font-medium">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#E9F5EC] border border-[#086B43] flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#086B43]" />
                  </span>
                  {metrics.doorsClosed} fechadas
                </span>
                <span className="text-[11px] font-semibold text-[#086B43] bg-[#E9F5EC] px-2 py-0.5 rounded-full">
                  Seguras
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-gray-500 font-medium">
                  <span className="w-3.5 h-3.5 rounded-full bg-amber-50 border border-amber-500 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  </span>
                  {metrics.doorsOpen} abertas
                </span>
                <span className="text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full font-medium">
                  Em uso
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Ar-condicionado */}
          <div className="bg-white rounded-2xl p-5 border border-gray-200/90 shadow-sm flex flex-col justify-between">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-xl bg-[#E9F5EC] text-[#086B43] flex items-center justify-center mb-3">
                <Snowflake className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#26352E]">
                Ar-condicionado
              </h3>
            </div>

            <div className="mt-4 space-y-2.5 border-t border-gray-100 pt-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#26352E] font-medium">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#E9F5EC] border border-[#086B43] flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#086B43]" />
                  </span>
                  {metrics.acOn} ligados
                </span>
                <span className="text-[11px] font-semibold text-[#086B43] bg-[#E9F5EC] px-2 py-0.5 rounded-full">
                  Climatizando
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-gray-500 font-medium">
                  <span className="w-3.5 h-3.5 rounded-full bg-gray-100 border border-gray-400 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                  </span>
                  {metrics.acOff} desligados
                </span>
                <span className="text-[11px] text-gray-400">Standby</span>
              </div>
            </div>
          </div>

          {/* Card 4: Status do sistema */}
          <div className="bg-white rounded-2xl p-5 border border-gray-200/90 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-[#26352E] mb-3">
                Status do sistema
              </h3>

              {metrics.offlineCount === 0 ? (
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#E9F5EC]/70 border border-[#A6D9A1]">
                  <span className="w-3 h-3 rounded-full bg-[#16834F] shrink-0 animate-pulse" />
                  <span className="text-xs font-semibold text-[#086B43]">
                    Todos os equipamentos online
                  </span>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-red-50 border border-red-200">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-600 shrink-0" />
                    <span className="text-xs font-semibold text-red-700">
                      {metrics.offlineCount} ambiente(s) offline
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-2 text-xs text-[#086B43] font-medium">
                    <span className="w-2 h-2 rounded-full bg-[#16834F]" />
                    {metrics.onlineCount} ambientes online
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 space-y-2">
              <p className="text-[11px] text-gray-500 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                <span>Última atualização: {lastSync}</span>
              </p>
              <button
                onClick={() => {
                  setLastSync(getCurrentTimestamp().replace(' - ', ' às '));
                  showToast('Telemetria dos controladores sincronizada.', 'success');
                }}
                className="w-full py-1.5 px-3 rounded-lg bg-[#F5F7F6] hover:bg-[#E9F5EC] text-[#086B43] text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Sincronizar agora
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Seção extra de valor agregado para TI: Acesso Rápido aos Ambientes Monitorados */}
      <section className="bg-white rounded-2xl p-5 border border-gray-200/90 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-bold text-[#26352E]">
              Monitoramento Rápido — Ambientes em Destaque (Subsolo)
            </h3>
            <p className="text-xs text-gray-500">
              Clique diretamente em qualquer sala ou laboratório para abrir a Tela 5 (Controle do Ambiente)
            </p>
          </div>
          <button
            onClick={() => setCurrentScreen('floors')}
            className="px-3 py-1.5 rounded-xl bg-[#E9F5EC] hover:bg-[#086B43] text-[#086B43] hover:text-white text-xs font-semibold transition-colors"
          >
            Ver todos os {metrics.total} ambientes
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {rooms.slice(0, 4).map((room) => (
            <button
              key={room.id}
              onClick={() => openRoomControl(room)}
              className="p-3.5 rounded-xl border border-gray-200 hover:border-[#086B43] bg-[#F5F7F6]/40 hover:bg-white transition-all text-left flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <RoomTypeIcon type={room.type} />
                  <div className="truncate">
                    <p className="text-xs font-bold text-[#26352E] group-hover:text-[#086B43] truncate">
                      {room.name}
                    </p>
                    <p className="text-[11px] text-gray-500">{room.floor}</p>
                  </div>
                </div>
                <StatusBadge
                  status={room.online ? 'Online' : 'Offline'}
                  size="xs"
                />
              </div>

              <div className="mt-3 pt-2.5 border-t border-gray-200/70 flex items-center justify-between text-[11px] text-gray-600">
                <span className="flex items-center gap-1">
                  <Lightbulb
                    className={`w-3.5 h-3.5 ${
                      room.light ? 'text-[#086B43]' : 'text-gray-400'
                    }`}
                  />
                  {room.light ? 'Ligada' : 'Desl.'}
                </span>
                <span className="flex items-center gap-1">
                  <DoorClosed
                    className={`w-3.5 h-3.5 ${
                      !room.doorOpen ? 'text-[#086B43]' : 'text-amber-600'
                    }`}
                  />
                  {room.doorOpen ? 'Aberta' : 'Fechada'}
                </span>
                <span className="flex items-center gap-1">
                  <Snowflake
                    className={`w-3.5 h-3.5 ${
                      room.acOn ? 'text-[#086B43]' : 'text-gray-400'
                    }`}
                  />
                  {room.acOn ? `${room.acTemp}°C` : 'Desl.'}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
