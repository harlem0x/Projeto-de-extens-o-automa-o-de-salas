import React from 'react';
import { AutomationProvider } from './context/AutomationContext';
import { useAutomation } from './context/automationState';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ConfirmModal from './components/ui/ConfirmModal';
import Toast from './components/ui/Toast';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import FloorsAndRooms from './pages/FloorsAndRooms';
import RoomControl from './pages/RoomControl';
import History from './pages/History';
import RoomManagement from './pages/RoomManagement';
import UserManagement from './pages/UserManagement';
import RoomRequests from './pages/RoomRequests';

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
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-white focus:p-4 focus:font-semibold focus:text-[#086B43]">Pular para o conteúdo</a>
        <Sidebar />

        <div className="flex-1 flex flex-col min-w-0 justify-between">
          <Header />

          <main id="main-content" tabIndex={-1} className="flex-1 px-4 sm:px-8 lg:px-10 py-8 sm:py-10 max-w-[1440px] w-full mx-auto">
            {currentScreen === 'dashboard' && <Dashboard />}
            {currentScreen === 'profile' && <Profile key={userProfile.id} />}
            {currentScreen === 'floors' && <FloorsAndRooms />}
            {currentScreen === 'room-control' && <RoomControl />}
            {currentScreen === 'history' && <History />}
            {currentScreen === 'rooms' && <RoomManagement />}
            {currentScreen === 'users' && <UserManagement />}
            {currentScreen === 'reservations' && <RoomRequests />}
          </main>

          <Footer />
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
