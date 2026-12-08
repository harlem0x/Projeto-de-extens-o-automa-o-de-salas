import React from 'react';
import {
  ChevronLeft,
  WifiOff,
  Wifi,
  AlertTriangle,
  RefreshCw,
  Lightbulb,
  DoorClosed,
  Snowflake
} from 'lucide-react';
import { useAutomation } from '../context/AutomationContext';
import StatusBadge from '../components/ui/StatusBadge';
import LightCard from '../components/devices/LightCard';
import DoorCard from '../components/devices/DoorCard';
import AcCard from '../components/devices/AcCard';

export default function RoomControl() {
  const {
    selectedRoom: room,
    setCurrentScreen,
    loadingAction,
    executeRoomCommand
  } = useAutomation();

  if (!room) return (
    <div className="bg-white border border-gray-200 rounded-2xl p-8 space-y-4">
      <h2 className="text-2xl font-bold">Sala indisponível</h2>
      <p>Esta sala está desativada ou não está cadastrada.</p>
      <button onClick={() => setCurrentScreen('rooms')} className="px-4 py-3 rounded-xl bg-[#086B43] text-white font-semibold">Gerenciar salas</button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Link Voltar + Cabeçalho do Ambiente Selecionado */}
      <div>
        <button
          onClick={() => setCurrentScreen('floors')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-[#086B43] mb-2 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Voltar
        </button>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#26352E]">
                {room.name} — {room.floor}
              </h2>
              <StatusBadge
                status={room.online ? 'Online' : 'Offline'}
                size="md"
                className={room.online ? 'px-3' : 'px-3 bg-red-100'}
              />
            </div>
            <p className="text-base text-gray-500 mt-0.5">
              Controle dos equipamentos deste ambiente
            </p>
          </div>

          {/* Simulador de Conectividade do Controlador IoT */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                executeRoomCommand(room.id, 'toggleOnline', !room.online)
              }
              className={`px-3 py-1.5 rounded-xl border text-sm font-semibold flex items-center gap-1.5 transition-all ${
                room.online
                  ? 'border-gray-200 bg-white text-gray-600 hover:border-red-300 hover:text-red-700'
                  : 'border-[#086B43] bg-[#E9F5EC] text-[#086B43]'
              }`}
              title="Simular queda ou retorno de conexão IoT deste ambiente"
            >
              {room.online ? (
                <>
                  <WifiOff className="w-3.5 h-3.5" />
                  Simular Offline
                </>
              ) : (
                <>
                  <Wifi className="w-3.5 h-3.5" />
                  Restaurar Conexão Online
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Alerta caso o ambiente esteja Offline */}
      {!room.online && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 flex flex-wrap items-center justify-between gap-3 text-red-800">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
            <div className="text-sm">
              <p className="font-bold">
                Controlador IoT Indisponível (Equipamento Offline)
              </p>
              <p className="text-red-700/90 mt-0.5">
                Os comandos remotos estão bloqueados até que a comunicação de rede com {room.name} seja restabelecida.
              </p>
            </div>
          </div>
          <button
            onClick={() => executeRoomCommand(room.id, 'toggleOnline', true)}
            className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold"
          >
            Reconectar Controlador
          </button>
        </div>
      )}

      {/* Três Cards Principais: Iluminação | Porta | Ar-condicionado (Fiel à Tela 5 da referência) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <LightCard room={room} />
        <DoorCard room={room} />
        <AcCard room={room} />
      </div>

      {/* Indicador de operação em andamento */}
      {loadingAction && (
        <div className="flex items-center justify-center gap-2 text-sm font-semibold text-[#086B43] bg-[#E9F5EC] py-2 px-4 rounded-xl">
          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          Operação em andamento: enviando comando ao controlador do ambiente...
        </div>
      )}

      {/* Seção Inferior: Status atual (Resumo visual dos estados dos equipamentos daquele ambiente) */}
      <div className="pt-2">
        <h3 className="text-xl font-bold text-[#26352E] mb-3.5">
          Status atual
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Resumo Iluminação */}
          <div className="bg-white rounded-xl p-4 border border-gray-200/90 shadow-sm flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#E9F5EC] text-[#086B43] flex items-center justify-center shrink-0">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#26352E]">Iluminação</p>
              <StatusBadge
                status={!room.online ? 'Offline' : room.light ? 'Ligada' : 'Desligada'}
                size="sm"
                className="mt-1"
              />
            </div>
          </div>

          {/* Resumo Porta */}
          <div className="bg-white rounded-xl p-4 border border-gray-200/90 shadow-sm flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#E9F5EC] text-[#086B43] flex items-center justify-center shrink-0">
              <DoorClosed className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#26352E]">Porta</p>
              <StatusBadge
                status={!room.online ? 'Offline' : room.doorOpen ? 'Aberta' : 'Fechada'}
                size="sm"
                className="mt-1"
              />
            </div>
          </div>

          {/* Resumo Ar-condicionado */}
          <div className="bg-white rounded-xl p-4 border border-gray-200/90 shadow-sm flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#E9F5EC] text-[#086B43] flex items-center justify-center shrink-0">
              <Snowflake className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#26352E]">
                Ar-condicionado
              </p>
              <StatusBadge
                status={!room.online ? 'Offline' : room.acOn ? 'Ligado' : 'Desligado'}
                label={!room.online ? 'Offline' : room.acOn ? `${room.acTemp}°C` : 'Desligado'}
                size="sm"
                className="mt-1"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
