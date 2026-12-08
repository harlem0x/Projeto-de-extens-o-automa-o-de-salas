import React from 'react';
import { Snowflake, Power, Minus, Plus } from 'lucide-react';
import { useAutomation } from '../../context/AutomationContext';
import StatusBadge from '../ui/StatusBadge';

export default function AcCard({ room }) {
  const { loadingAction, executeRoomCommand } = useAutomation();

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-200/90 shadow-sm flex flex-col items-center text-center justify-between">
      <div className="flex flex-col items-center w-full">
        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 transition-colors ${
            !room.online
              ? 'bg-red-50 text-red-500'
              : room.acOn
              ? 'bg-[#E9F5EC] text-[#086B43]'
              : 'bg-gray-100 text-gray-500'
          }`}
        >
          <Snowflake className="w-9 h-9" />
        </div>

        <h3 className="text-xl font-bold text-[#26352E]">Ar-condicionado</h3>

        {/* Badge de Status Atual + Toggle Ligar/Desligar */}
        <div className="mt-3 flex items-center gap-2">
          {!room.online ? (
            <StatusBadge status="Offline" size="lg" />
          ) : (
            <button
              type="button"
              disabled={loadingAction === 'ac'}
              onClick={() =>
                executeRoomCommand(room.id, 'ac', !room.acOn, {
                  equip: 'Ar-condicionado',
                  action: room.acOn ? 'Desligar' : 'Ligar'
                })
              }
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-sm font-semibold transition-all ${
                room.acOn
                  ? 'bg-[#E9F5EC] text-[#086B43] hover:bg-[#d5ebd9]'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title="Clique para ligar ou desligar o ar-condicionado"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  room.acOn ? 'bg-[#16834F]' : 'bg-gray-400'
                }`}
              />
              {room.acOn ? 'Ligado' : 'Desligado'}
              <Power className="w-3 h-3 ml-1" />
            </button>
          )}
        </div>
      </div>

      {/* Controle de Temperatura (- | 22°C | +) idêntico à Tela 5 da referência */}
      <div className="mt-6 w-full space-y-2">
        <div className="flex items-center justify-between bg-[#F5F7F6] border border-gray-200 rounded-xl p-1.5">
          <button
            type="button"
            disabled={(room.online && !room.acOn) || room.acTemp <= 16 || loadingAction === 'temp'}
            onClick={() => {
              const nextT = Math.max(16, room.acTemp - 1);
              executeRoomCommand(room.id, 'temp', nextT, {
                equip: 'Ar-condicionado',
                action: `Alterar temperatura (${nextT}°C)`
              });
            }}
            className="w-9 h-9 rounded-lg bg-white hover:bg-[#E9F5EC] text-[#26352E] hover:text-[#086B43] border border-gray-200 flex items-center justify-center font-bold transition-colors disabled:opacity-40"
            title="Diminuir temperatura"
          >
            <Minus className="w-4 h-4" />
          </button>

          <span className="text-base font-extrabold text-[#26352E]">
            {room.acTemp}°C
          </span>

          <button
            type="button"
            disabled={(room.online && !room.acOn) || room.acTemp >= 28 || loadingAction === 'temp'}
            onClick={() => {
              const nextT = Math.min(28, room.acTemp + 1);
              executeRoomCommand(room.id, 'temp', nextT, {
                equip: 'Ar-condicionado',
                action: `Alterar temperatura (${nextT}°C)`
              });
            }}
            className="w-9 h-9 rounded-lg bg-white hover:bg-[#E9F5EC] text-[#26352E] hover:text-[#086B43] border border-gray-200 flex items-center justify-center font-bold transition-colors disabled:opacity-40"
            title="Aumentar temperatura"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
