import React from 'react';
import { AutomationProvider, useAutomation } from './context/AutomationContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import BottomWave from './components/layout/BottomWave';
import ConfirmModal from './components/ui/ConfirmModal';
import Toast from './components/ui/Toast';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import FloorsAndRooms from './pages/FloorsAndRooms';
import RoomControl from './pages/RoomControl';
import History from './pages/History';

function AutocetShell() {
  const { currentScreen, userProfile } = useAutomation();

  // Tela 1 (Login): layout split-screen institucional
  if (currentScreen === 'login') {
    return (
      <>
        <Login />
        <Toast />
      </>
    );
  }

  // Shell Administrativo Padrão (Telas 2, 3, 4, 5 e 6)
  return (
    <div className="min-h-screen w-full bg-[#F5F7F6] flex flex-col">
      <div className="flex-1 flex relative">
        <Sidebar />

        <div className="flex-1 flex flex-col min-w-0 justify-between">
          <Header />

          <main className="flex-1 px-5 sm:px-8 py-6 max-w-6xl w-full mx-auto">
            {currentScreen === 'dashboard' && <Dashboard />}
            {currentScreen === 'profile' && <Profile key={userProfile.id} />}
            {currentScreen === 'floors' && <FloorsAndRooms />}
            {currentScreen === 'room-control' && <RoomControl />}
            {currentScreen === 'history' && <History />}
          </main>

          <BottomWave />
        </div>
      </div>

      <ConfirmModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AutomationProvider>
      <AutocetShell />
    </AutomationProvider>
  );
}
