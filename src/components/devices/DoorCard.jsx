import React from 'react';
import { DoorOpen, DoorClosed } from 'lucide-react';
import { useAutomation } from '../../context/AutomationContext';
import StatusBadge from '../ui/StatusBadge';

export default function DoorCard({ room }) {
  const { loadingAction, executeRoomCommand, setConfirmModal } = useAutomation();

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-200/90 shadow-sm flex flex-col items-center text-center justify-between">
      <div className="flex flex-col items-center w-full">
        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 transition-colors ${
            !room.online
              ? 'bg-red-50 text-red-500'
              : !room.doorOpen
              ? 'bg-[#E9F5EC] text-[#086B43]'
              : 'bg-amber-50 text-amber-600'
          }`}
        >
          {room.doorOpen ? (
            <DoorOpen className="w-9 h-9" />
          ) : (
            <DoorClosed className="w-9 h-9" />
          )}
        </div>

        <h3 className="text-xl font-bold text-[#26352E]">Porta</h3>

        {/* Badge de Status Atual */}
        <div className="mt-3">
          <StatusBadge
            status={!room.online ? 'Offline' : room.doorOpen ? 'Aberta' : 'Fechada'}
            size="lg"
          />
        </div>
      </div>

      {/* Botões Abrir | Fechar (Com confirmação de segurança ao destravar porta remotamente) */}
      <div className="mt-6 w-full grid grid-cols-2 gap-2.5">
        <button
          type="button"
          disabled={loadingAction === 'door'}
          onClick={() => {
            if (!room.doorOpen && room.online) {
              setConfirmModal({
                title: `Destravar porta de ${room.name}?`,
                description: `Esta operação enviará um comando de abertura remota à fechadura eletromagnética do ${room.name} (${room.floor}).`,
                confirmLabel: 'Confirmar abertura',
                danger: false,
                onConfirm: () => {
                  setConfirmModal(null);
                  executeRoomCommand(room.id, 'door', true, {
                    equip: 'Porta',
                    action: 'Abrir'
                  });
                }
              });
            } else {
              executeRoomCommand(room.id, 'door', true, {
                equip: 'Porta',
                action: 'Abrir'
              });
            }
          }}
          className={`py-2.5 px-4 rounded-xl text-sm font-bold transition-all ${
            !room.doorOpen
              ? 'bg-[#086B43] hover:bg-[#16834F] text-white shadow-sm'
              : 'bg-[#F5F7F6] text-gray-500 border border-gray-200'
          }`}
        >
          Abrir
        </button>

        <button
          type="button"
          disabled={loadingAction === 'door'}
          onClick={() =>
            executeRoomCommand(room.id, 'door', false, {
              equip: 'Porta',
              action: 'Fechar'
            })
          }
          className={`py-2.5 px-4 rounded-xl text-sm font-bold transition-all ${
            room.doorOpen
              ? 'bg-[#086B43] hover:bg-[#16834F] text-white shadow-sm'
              : 'bg-[#F5F7F6] hover:bg-[#E9F5EC] text-[#26352E] border border-gray-200'
          }`}
        >
          Fechar
        </button>
      </div>
    </div>
  );
}
