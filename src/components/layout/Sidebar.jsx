import React from 'react';
import { LayoutDashboard, Sliders, User, LogOut, History, Building2, Users, CalendarDays, X } from 'lucide-react';
import { useAutomation } from '../../context/automationState';
import { UnicetBrandVertical } from '../ui/StatusBadge';

export default function Sidebar() {
  const {
    currentScreen,
    setCurrentScreen,
    mobileMenuOpen,
    setMobileMenuOpen,
    requestLogout
  } = useAutomation();

  // Determina qual item do menu lateral está ativo
  const activeNavGroup =
    currentScreen === 'dashboard'
      ? 'inicio'
      : currentScreen === 'profile'
      ? 'perfil'
      : 'controles';

  const roomsNav = (
    <button
      onClick={() => { setCurrentScreen('rooms'); setMobileMenuOpen(false); }}
      aria-current={currentScreen === 'rooms' ? 'page' : undefined}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-colors ${currentScreen === 'rooms' ? 'bg-[#16834F] text-white' : 'text-white/85 hover:bg-white/10'}`}
    >
      <Building2 className="w-5 h-5 shrink-0" />
      <span>Gerenciar salas</span>
    </button>
  );

  const usersNav = (
    <button onClick={() => { setCurrentScreen('users'); setMobileMenuOpen(false); }} aria-current={currentScreen === 'users' ? 'page' : undefined} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-colors ${currentScreen === 'users' ? 'bg-[#16834F] text-white' : 'text-white/85 hover:bg-white/10'}`}>
      <Users className="w-5 h-5 shrink-0" /><span>Gerenciar usuários</span>
    </button>
  );

  const requestsNav = (
    <button onClick={() => { setCurrentScreen('reservations'); setMobileMenuOpen(false); }} aria-current={currentScreen === 'reservations' ? 'page' : undefined} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-colors ${currentScreen === 'reservations' ? 'bg-[#16834F] text-white' : 'text-white/85 hover:bg-white/10'}`}>
      <CalendarDays className="w-5 h-5 shrink-0" /><span>Solicitar sala</span>
    </button>
  );

  return (
    <>
      {/* MENU LATERAL PADRONIZADO (Fiel às Telas 2 a 6 da imagem de referência) */}
      <aside className="hidden lg:flex sticky top-0 h-screen overflow-y-auto w-64 bg-[#086B43] text-white flex-col justify-between shrink-0 select-none shadow-lg">
        <div>
          {/* Topo do Menu Lateral com Logotipo Oficial UNI-CET Centro Universitário */}
          <div className="pt-6 pb-5 px-4 flex flex-col items-center border-b border-white/10">
            <UnicetBrandVertical light={true} size="md" />
          </div>

          {/* Links Principais: Início, Controles, Meu perfil (+ atalho Histórico) */}
          <nav className="mt-5 px-3 space-y-1.5">
            <button
              onClick={() => setCurrentScreen('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                activeNavGroup === 'inicio'
                  ? 'bg-[#16834F] text-white shadow-sm'
                  : 'text-white/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setCurrentScreen('floors')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                currentScreen === 'floors' || currentScreen === 'room-control'
                  ? 'bg-[#16834F] text-white shadow-sm'
                  : 'text-white/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Sliders className="w-4 h-4 shrink-0" />
              <span>Controles</span>
            </button>

            {requestsNav}
            {roomsNav}
            {usersNav}

            <button
              onClick={() => setCurrentScreen('profile')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                activeNavGroup === 'perfil'
                  ? 'bg-[#16834F] text-white shadow-sm'
                  : 'text-white/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              <User className="w-4 h-4 shrink-0" />
              <span>Meu perfil</span>
            </button>

            {/* Sub-navegação contextual para Histórico (Tela 6) */}
            <div className="pt-3 mt-3 border-t border-white/10">
              <p className="px-4 text-sm font-bold uppercase tracking-wider text-[#A6D9A1]/80 mb-1.5">
                Auditoria & Logs
              </p>
              <button
                onClick={() => setCurrentScreen('history')}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  currentScreen === 'history'
                    ? 'bg-[#16834F] text-white shadow-sm'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <History className="w-4 h-4 shrink-0" />
                <span>Histórico de Ações</span>
              </button>
            </div>
          </nav>
        </div>

        {/* Rodapé do Menu Lateral: Botão Sair */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={requestLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold text-white/90 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* DRAWER LATERAL MOBILE (Responsividade) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-64 overflow-y-auto bg-[#086B43] text-white flex flex-col justify-between h-full z-10 shadow-2xl">
            <div>
              <div className="p-4 flex items-center justify-between gap-3 border-b border-white/10">
                <div className="flex-1 min-w-0">
                  <UnicetBrandVertical light={true} size="sm" />
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg bg-white/10 text-white shrink-0"
                  aria-label="Fechar menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-4 px-3 space-y-1.5">
                    <button
                  onClick={() => {
                    setCurrentScreen('dashboard');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold ${
                    currentScreen === 'dashboard'
                      ? 'bg-[#16834F] text-white'
                      : 'text-white/85'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </button>

                <button
                  onClick={() => {
                    setCurrentScreen('floors');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold ${
                    currentScreen === 'floors' || currentScreen === 'room-control'
                      ? 'bg-[#16834F] text-white'
                      : 'text-white/85'
                  }`}
                >
                  <Sliders className="w-4 h-4" />
                  <span>Controles</span>
                </button>

                {requestsNav}
                {roomsNav}
                {usersNav}

                <button
                  onClick={() => {
                    setCurrentScreen('profile');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold ${
                    currentScreen === 'profile'
                      ? 'bg-[#16834F] text-white'
                      : 'text-white/85'
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span>Meu perfil</span>
                </button>

                <button
                  onClick={() => {
                    setCurrentScreen('history');
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold ${
                    currentScreen === 'history'
                      ? 'bg-[#16834F] text-white'
                      : 'text-white/85'
                  }`}
                >
                  <History className="w-4 h-4" />
                  <span>Histórico</span>
                </button>
              </nav>
            </div>

            <div className="p-4 border-t border-white/10">
              <button
                onClick={requestLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold text-white/90 hover:bg-white/10"
              >
                <LogOut className="w-4 h-4" />
                <span>Sair</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
