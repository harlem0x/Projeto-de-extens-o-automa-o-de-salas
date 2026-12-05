import React from 'react';
import { Lightbulb } from 'lucide-react';
import { useAutomation } from '../../context/AutomationContext';
import StatusBadge from '../ui/StatusBadge';

export default function LightCard({ room }) {
  const { loadingAction, executeRoomCommand } = useAutomation();

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-200/90 shadow-sm flex flex-col items-center text-center justify-between">
      <div className="flex flex-col items-center w-full">
        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 transition-colors ${
            !room.online
              ? 'bg-red-50 text-red-500'
              : room.light
              ? 'bg-[#E9F5EC] text-[#086B43]'
              : 'bg-gray-100 text-gray-400'
          }`}
        >
          <Lightbulb className="w-9 h-9" />
        </div>

        <h3 className="text-lg font-bold text-[#26352E]">Iluminação</h3>

        {/* Badge de Status Atual */}
        <div className="mt-3">
          <StatusBadge
            status={!room.online ? 'Offline' : room.light ? 'Ligada' : 'Desligada'}
            size="lg"
          />
        </div>
      </div>

      {/* Botões Desligar | Ligar */}
      <div className="mt-6 w-full grid grid-cols-2 gap-2.5">
        <button
          type="button"
          disabled={loadingAction === 'light'}
          onClick={() =>
            executeRoomCommand(room.id, 'light', false, {
              equip: 'Luz',
              action: 'Desligar'
            })
          }
          className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
            room.light
              ? 'bg-[#086B43] hover:bg-[#16834F] text-white shadow-sm'
              : 'bg-[#F5F7F6] text-gray-500 border border-gray-200'
          }`}
        >
          Desligar
        </button>

        <button
          type="button"
          disabled={loadingAction === 'light'}
          onClick={() =>
            executeRoomCommand(room.id, 'light', true, {
              equip: 'Luz',
              action: 'Ligar'
            })
          }
          className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
            !room.light
              ? 'bg-[#086B43] hover:bg-[#16834F] text-white shadow-sm'
              : 'bg-[#F5F7F6] hover:bg-[#E9F5EC] text-[#26352E] border border-gray-200'
          }`}
        >
          Ligar
        </button>
      </div>
    </div>
  );
}
