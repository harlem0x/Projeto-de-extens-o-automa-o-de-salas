import React, { useState, useEffect, useRef } from 'react';
import {
  Bell,
  ChevronDown,
  CheckCircle2,
  History,
  LogOut,
  Menu,
  User,
  X
} from 'lucide-react';
import { useAutomation } from '../../context/automationState';

// Header Superior Padronizado (Título AUTOCET + Sino de Notificações + Usuário Autenticado)
export default function Header() {
  const {
    setCurrentScreen,
    setMobileMenuOpen,
    mobileMenuOpen,
    rooms,
    logs,
    metrics,
    userProfile,
    can,
    openRoomControl,
    requestLogout
  } = useAutomation();

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const actionsContainerRef = useRef(null);

  // Fecha dropdowns ao clicar fora ou pressionar Escape
  useEffect(() => {
    if (!notificationsOpen && !userDropdownOpen) return;

    const handleClickOutside = (event) => {
      if (
        actionsContainerRef.current &&
        !actionsContainerRef.current.contains(event.target)
      ) {
        setNotificationsOpen(false);
        setUserDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setNotificationsOpen(false);
        setUserDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [notificationsOpen, userDropdownOpen]);

  return (
    <header className="h-[var(--app-header-height)] shrink-0 bg-white border-b border-gray-200/80 px-4 sm:px-8 py-4 flex items-center justify-between gap-2 sm:gap-4 sticky top-0 z-30">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={() => {
            setNotificationsOpen(false);
            setUserDropdownOpen(false);
            setMobileMenuOpen(true);
          }}
          className="inline-flex items-center justify-center shrink-0 p-2 rounded-xl border border-gray-200 text-[#26352E] hover:bg-[#E9F5EC]"
          aria-label="Abrir menu"
          aria-haspopup="dialog"
          aria-expanded={mobileMenuOpen}
          aria-controls="navigation-menu"
        >
          <Menu className="w-6 h-6" aria-hidden="true" />
        </button>

        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-[#086B43] tracking-tight leading-none">
            AUTOCET
          </h1>
          <p className="hidden sm:block text-sm text-gray-500 mt-1">
            Sistema de Automação UNI-CET
          </p>
        </div>
      </div>

      {/* Direita do Header: Notificações + Usuário Autenticado */}
      <div ref={actionsContainerRef} className="flex items-center gap-1 sm:gap-3 relative shrink-0">
        {/* Notificações operacionais dependem da permissão do dashboard. */}
        {can('dashboard') && <div className="relative">
          <button
            onClick={() => {
              setNotificationsOpen((prev) => !prev);
              setUserDropdownOpen(false);
            }}
            className="p-2 rounded-xl hover:bg-[#F5F7F6] text-[#26352E] relative transition-colors"
            title="Notificações do sistema"
            aria-label="Notificações do sistema"
          >
            <Bell className="w-5 h-5" />
            {metrics.offlineCount > 0 ? (
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 absolute top-1.5 right-1.5 ring-2 ring-white" />
            ) : (
              <span className="w-2 h-2 rounded-full bg-[#16834F] absolute top-1.5 right-1.5 ring-2 ring-white" />
            )}
          </button>

          {notificationsOpen && (
            <div className="fixed inset-x-4 top-24 sm:absolute sm:inset-x-auto sm:top-auto sm:right-0 mt-2 sm:w-96 bg-white rounded-2xl shadow-xl border border-gray-200 p-4 z-40">
              <div className="flex items-center justify-between pb-2.5 border-b border-gray-100">
                <span className="text-sm font-bold text-[#26352E]">
                  Notificações de Automação
                </span>
                <button
                  onClick={() => setNotificationsOpen(false)}
                  className="text-gray-500 hover:text-gray-600"
                  aria-label="Fechar notificações"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-3 space-y-2.5 max-h-60 overflow-y-auto text-sm">
                {metrics.offlineCount > 0 ? (
                  rooms
                    .filter((r) => !r.online)
                    .map((r) => (
                      <div
                        key={r.id}
                        onClick={() => {
                          if (can('controls')) openRoomControl(r);
                          setNotificationsOpen(false);
                        }}
                        className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-800 cursor-pointer hover:bg-red-100/70"
                      >
                        <p className="font-bold">Alerta: {r.name} Offline</p>
                        <p className="text-sm text-red-700 mt-0.5">
                          {r.floor}{can('controls') ? ' — Clique para inspecionar controlador.' : ''}
                        </p>
                      </div>
                    ))
                ) : (
                  <div className="p-3 rounded-xl bg-[#E9F5EC]/70 text-[#086B43] flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      Todos os {metrics.total} ambientes estão online e operando
                      normalmente.
                    </span>
                  </div>
                )}
                {can('history') && <div className="p-2.5 rounded-xl bg-[#F5F7F6] text-gray-600">
                  <p className="font-semibold text-[#26352E]">
                    Última ação registrada
                  </p>
                  <p className="text-sm mt-0.5">
                    {logs[0]?.room}: {logs[0]?.equipment} ({logs[0]?.action})
                  </p>
                </div>}
              </div>
            </div>
          )}
        </div>}

        {/* Perfil do Usuário Autenticado (Avatar sincronizado - BUG-04) */}
        <div className="relative">
          <button
            onClick={() => {
              setUserDropdownOpen((prev) => !prev);
              setNotificationsOpen(false);
            }}
            className="flex items-center gap-1.5 sm:gap-2.5 py-1.5 px-1.5 sm:px-2.5 rounded-xl hover:bg-[#F5F7F6] transition-colors"
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold overflow-hidden shrink-0 border border-[#086B43]/15"
              style={{ backgroundColor: userProfile.avatarColor }}
            >
              {userProfile.avatarUrl ? (
                <img
                  src={userProfile.avatarUrl}
                  alt={userProfile.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-4 h-4 text-white" />
              )}
            </div>
            <span className="text-sm sm:text-base font-semibold text-[#26352E] hidden sm:inline max-w-[200px] truncate">
              {userProfile.name}
            </span>
            <ChevronDown className="w-4 h-4 text-gray-500 shrink-0" />
          </button>

          {userDropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 z-40 text-sm">
              <div className="px-4 py-2 border-b border-gray-100">
                <p className="font-bold text-[#26352E] truncate">
                  {userProfile.name}
                </p>
                <p className="text-gray-500 truncate">{userProfile.email}</p>
              </div>
              {can('profile') && <button
                onClick={() => {
                  setCurrentScreen('profile');
                  setUserDropdownOpen(false);
                }}
                className="w-full px-4 py-2.5 text-left hover:bg-[#F5F7F6] flex items-center gap-2.5 text-[#26352E] font-medium"
              >
                <User className="w-4 h-4 text-[#086B43]" />
                Meu perfil
              </button>}
              {can('history') && <button
                onClick={() => {
                  setCurrentScreen('history');
                  setUserDropdownOpen(false);
                }}
                className="w-full px-4 py-2.5 text-left hover:bg-[#F5F7F6] flex items-center gap-2.5 text-[#26352E] font-medium"
              >
                <History className="w-4 h-4 text-[#086B43]" />
                Histórico do sistema
              </button>}
              <div className="my-1 border-t border-gray-100" />
              <button
                onClick={() => {
                  setUserDropdownOpen(false);
                  requestLogout();
                }}
                className="w-full px-4 py-2.5 text-left hover:bg-red-50 flex items-center gap-2.5 text-red-600 font-semibold"
              >
                <LogOut className="w-4 h-4" />
                Sair do sistema
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
