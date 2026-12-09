import React, { useEffect, useRef } from 'react';
import { LayoutDashboard, Sliders, User, LogOut, History, Building2, Users, CalendarDays, X } from 'lucide-react';
import { useAutomation } from '../../context/automationState';
import { UnicetBrandVertical } from '../ui/StatusBadge';

const ITEMS = [
  { screen: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { screen: 'floors', label: 'Controles', icon: Sliders },
  { screen: 'reservations', label: 'Solicitação de sala', icon: CalendarDays },
  { screen: 'rooms', label: 'Gerenciar salas', icon: Building2 },
  { screen: 'users', label: 'Gerenciar usuários', icon: Users },
  { screen: 'profile', label: 'Meu perfil', icon: User },
  { screen: 'history', label: 'Histórico de ações', icon: History }
];

export default function Sidebar() {
  const { currentScreen, setCurrentScreen, mobileMenuOpen, setMobileMenuOpen, requestLogout, canAccessScreen } = useAutomation();
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!mobileMenuOpen) {
      if (dialog.open) dialog.close();
      return;
    }
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [mobileMenuOpen]);

  const nav = <nav aria-label="Navegação principal" className="mt-5 px-3 space-y-1.5">
    {ITEMS.filter((item) => canAccessScreen(item.screen)).map(({ screen, label, icon: Icon }) => {
      const active = currentScreen === screen || (screen === 'floors' && currentScreen === 'room-control') || (screen === 'reservations' && currentScreen === 'reservation-request');
      return <button key={screen} aria-current={active ? 'page' : undefined} onClick={() => { setCurrentScreen(screen); setMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-colors ${active ? 'bg-[#16834F] text-white' : 'text-white/85 hover:bg-white/10'}`}><Icon className="w-5 h-5 shrink-0" aria-hidden="true" /><span className="min-w-0 text-left">{label}</span></button>;
    })}
  </nav>;
  const logout = <div className="p-4 border-t border-white/10"><button onClick={requestLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold text-white/90 hover:bg-white/10"><LogOut className="w-5 h-5 shrink-0" aria-hidden="true" />Sair</button></div>;
  return (
    <dialog
      ref={dialogRef}
      id="navigation-menu"
      aria-labelledby="navigation-menu-title"
      onCancel={(event) => { event.preventDefault(); setMobileMenuOpen(false); }}
      onClose={() => setMobileMenuOpen(false)}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) setMobileMenuOpen(false);
      }}
      className="navigation-drawer bg-[#086B43] text-white border-0 p-0 shadow-2xl backdrop:bg-black/50"
    >
      <aside className="min-h-full flex flex-col justify-between">
        <div>
          <div className="p-4 flex items-center justify-between gap-4 border-b border-white/10">
            <div className="flex-1 min-w-0"><UnicetBrandVertical light size="sm" /></div>
            <button type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Fechar menu" className="inline-flex items-center justify-center p-2 rounded-xl bg-white/10 hover:bg-white/20 shrink-0"><X className="w-6 h-6" aria-hidden="true" /></button>
          </div>
          <h2 id="navigation-menu-title" className="px-7 pt-5 text-sm text-[#A6D9A1] font-semibold">Menu principal</h2>
          {nav}
        </div>
        {logout}
      </aside>
    </dialog>
  );
}
