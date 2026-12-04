import React, { useState, useMemo, useEffect } from 'react';
import {
  Home,
  Sliders,
  User,
  LogOut,
  Bell,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Layers,
  Lightbulb,
  DoorOpen,
  DoorClosed,
  Snowflake,
  Search,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  WifiOff,
  Wifi,
  Minus,
  Plus,
  History,
  Menu,
  X,
  RefreshCw,
  ShieldCheck,
  Building2,
  FlaskConical,
  Package,
  Users,
  Power,
  Camera,
  Clock,
  Filter,
  Activity,
  Terminal,
  Info
} from 'lucide-react';

// ============================================================================
// 1. IDENTIDADE VISUAL & ASSETS (SVG / Base64 Logotipo Institucional UNI-CET)
// ============================================================================

const UnicetLogoMark = ({ className = "w-12 h-12", light = false }) => (
  <svg viewBox="0 0 100 92" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* U Base Structure */}
    <path
      d="M16 14C16 11.7909 17.7909 10 20 10H31C33.2091 10 35 11.7909 35 14V49C35 58.3888 42.6112 66 52 66C55.8 66 59.3 64.8 62.1 62.7L73.5 74.1C67.4 79.6 59.3 83 50.5 83C31.4462 83 16 67.5538 16 48.5V14Z"
      fill={light ? "#A6D9A1" : "#086B43"}
    />
    {/* Lower Swoosh of the U */}
    <path
      d="M36 69.5C45.5 73.5 64 70.5 72.5 55.5C75.2 50.7 76.5 45.5 76.5 41.5H88.5C88.5 61.5 73 82.5 49.5 82.5C44.2 82.5 39.6 81.3 35.5 79.2L36 69.5Z"
      fill={light ? "#FFFFFF" : "#065233"}
    />
    {/* Stylized Tech Leaves / Flame on Top Right of U */}
    <path
      d="M52 15C52 8.5 58 4 66 4H79C81.2 4 83 5.8 83 8V19C83 25 78 29 71 29H57L52 15Z"
      fill={light ? "#A6D9A1" : "#56AB68"}
    />
    <path
      d="M47 34C47 28 53 23 61 23H75L64 38H49C47.8 38 47 36.2 47 34Z"
      fill={light ? "#D1F0CE" : "#439958"}
    />
    <path
      d="M65 42L79 25C82 25 85 27.5 85 31V41C85 47 79 51 72 51H61L65 42Z"
      fill={light ? "#FFFFFF" : "#26824B"}
    />
    <path
      d="M44 52L54 41H64L53 55H45.5C44.2 55 43.3 53.3 44 52Z"
      fill={light ? "#A6D9A1" : "#56AB68"}
    />
  </svg>
);

const UnicetBrandVertical = ({ light = false, size = "md" }) => {
  const isLg = size === "lg";
  return (
    <div className="flex flex-col items-center select-none">
      <UnicetLogoMark
        className={isLg ? "w-20 h-20 mb-1" : "w-12 h-12 mb-0.5"}
        light={light}
      />
      <div
        className={`font-extrabold tracking-tight leading-none ${
          isLg ? "text-3xl" : "text-lg"
        } ${light ? "text-white" : "text-[#086B43]"}`}
      >
        UNI-CET
      </div>
      <div
        className={`font-semibold tracking-[0.28em] uppercase mt-1 ${
          isLg ? "text-[11px]" : "text-[8px]"
        } ${light ? "text-[#A6D9A1]" : "text-[#26352E]"}`}
      >
        FACULDADE
      </div>
    </div>
  );
};

// ============================================================================
// 2. DADOS INICIAIS DOS AMBIENTES & HISTÓRICO (GROUNDED COM A REFERÊNCIA)
// ============================================================================
// Na imagem de referência:
// Resumo geral exibe:
// - Iluminação: 12 ligadas, 8 desligadas (Total: 20 ambientes)
// - Portas: 18 fechadas, 2 abertas (Total: 20 ambientes)
// - Ar-condicionado: 15 ligados, 5 desligados (Total: 20 ambientes)
// - Status do sistema: Todos os equipamentos online | Última atualização: 10/12/2026 às 14:35
// Subsolo exibe 8 ambientes na Tela 4: Sala 001, Sala 002, Laboratório 01, Laboratório 02,
// Laboratório 03, Sala 003, Depósito, Sala de Reunião.
// Distribuímos os demais 12 ambientes nos andares 1º, 2º e 3º (4 ambientes por andar)
// totalizando exatamente os 20 ambientes e os exatos números do resumo geral!

const INITIAL_ROOMS = [
  // SUBSOLO (8 Ambientes - exatamente os 8 da Tela 4 da imagem de referência)
  {
    id: 'sub-lab-01',
    name: 'Laboratório 01',
    floor: 'Subsolo',
    type: 'lab',
    online: true,
    light: true,      // Na Tela 5: Iluminação Ligada
    doorOpen: false,  // Na Tela 5: Porta Fechada
    acOn: true,       // Na Tela 5: Ar-condicionado Ligado
    acTemp: 22        // Na Tela 5: 22°C
  },
  {
    id: 'sub-sala-001',
    name: 'Sala 001',
    floor: 'Subsolo',
    type: 'classroom',
    online: true,
    light: true,
    doorOpen: false,
    acOn: true,
    acTemp: 23
  },
  {
    id: 'sub-sala-002',
    name: 'Sala 002',
    floor: 'Subsolo',
    type: 'classroom',
    online: true,
    light: false,
    doorOpen: false,
    acOn: false,
    acTemp: 24
  },
  {
    id: 'sub-lab-02',
    name: 'Laboratório 02',
    floor: 'Subsolo',
    type: 'lab',
    online: true,
    light: true,
    doorOpen: false,
    acOn: true,
    acTemp: 21
  },
  {
    id: 'sub-lab-03',
    name: 'Laboratório 03',
    floor: 'Subsolo',
    type: 'lab',
    online: true,
    light: false,
    doorOpen: false,
    acOn: false,
    acTemp: 23
  },
  {
    id: 'sub-sala-003',
    name: 'Sala 003',
    floor: 'Subsolo',
    type: 'classroom',
    online: true,
    light: true,
    doorOpen: false,
    acOn: true,
    acTemp: 22
  },
  {
    id: 'sub-deposito',
    name: 'Depósito',
    floor: 'Subsolo',
    type: 'storage',
    online: true,
    light: false,
    doorOpen: false,
    acOn: false,
    acTemp: 25
  },
  {
    id: 'sub-reuniao',
    name: 'Sala de Reunião',
    floor: 'Subsolo',
    type: 'meeting',
    online: true,
    light: true,
    doorOpen: true,
    acOn: true,
    acTemp: 22
  },

  // 1º ANDAR (4 Ambientes)
  {
    id: '1a-sala-101',
    name: 'Sala 101',
    floor: '1º Andar',
    type: 'classroom',
    online: true,
    light: true,
    doorOpen: false,
    acOn: true,
    acTemp: 22
  },
  {
    id: '1a-sala-102',
    name: 'Sala 102',
    floor: '1º Andar',
    type: 'classroom',
    online: true,
    light: true,
    doorOpen: true,
    acOn: true,
    acTemp: 23
  },
  {
    id: '1a-sala-103',
    name: 'Sala 103',
    floor: '1º Andar',
    type: 'classroom',
    online: true,
    light: false,
    doorOpen: false,
    acOn: true,
    acTemp: 22
  },
  {
    id: '1a-lab-redes',
    name: 'Laboratório de Redes',
    floor: '1º Andar',
    type: 'lab',
    online: true,
    light: true,
    doorOpen: false,
    acOn: true,
    acTemp: 20
  },

  // 2º ANDAR (4 Ambientes)
  {
    id: '2a-sala-201',
    name: 'Sala 201',
    floor: '2º Andar',
    type: 'classroom',
    online: true,
    light: true,
    doorOpen: false,
    acOn: true,
    acTemp: 22
  },
  {
    id: '2a-sala-202',
    name: 'Sala 202',
    floor: '2º Andar',
    type: 'classroom',
    online: true,
    light: false,
    doorOpen: false,
    acOn: false,
    acTemp: 24
  },
  {
    id: '2a-lab-hardware',
    name: 'Laboratório de Hardware',
    floor: '2º Andar',
    type: 'lab',
    online: true,
    light: true,
    doorOpen: false,
    acOn: true,
    acTemp: 21
  },
  {
    id: '2a-coord',
    name: 'Sala de Coordenação',
    floor: '2º Andar',
    type: 'meeting',
    online: true,
    light: false,
    doorOpen: false,
    acOn: true,
    acTemp: 23
  },

  // 3º ANDAR (4 Ambientes)
  {
    id: '3a-sala-301',
    name: 'Sala 301',
    floor: '3º Andar',
    type: 'classroom',
    online: true,
    light: true,
    doorOpen: false,
    acOn: true,
    acTemp: 22
  },
  {
    id: '3a-sala-302',
    name: 'Sala 302',
    floor: '3º Andar',
    type: 'classroom',
    online: true,
    light: false,
    doorOpen: false,
    acOn: false,
    acTemp: 24
  },
  {
    id: '3a-auditorio',
    name: 'Auditório Principal',
    floor: '3º Andar',
    type: 'meeting',
    online: true,
    light: true,
    doorOpen: false,
    acOn: true,
    acTemp: 21
  },
  {
    id: '3a-servidores',
    name: 'Sala de Servidores (CPD)',
    floor: '3º Andar',
    type: 'lab',
    online: true,
    light: false,
    doorOpen: false,
    acOn: true,
    acTemp: 18
  }
];

// Histórico inicial fiel à Tela 6 da imagem de referência + registros adicionais para paginação
const INITIAL_LOGS = [
  {
    id: 'log-1',
    timestamp: '10/12/2026 - 14:32',
    period: '7d',
    user: 'Equipe de TI',
    room: 'Laboratório 01',
    floor: 'Subsolo',
    equipment: 'Luz',
    action: 'Desligar',
    status: 'Sucesso'
  },
  {
    id: 'log-2',
    timestamp: '10/12/2026 - 14:20',
    period: '7d',
    user: 'Equipe de TI',
    room: 'Sala 102',
    floor: '1º Andar',
    equipment: 'Porta',
    action: 'Abrir',
    status: 'Sucesso'
  },
  {
    id: 'log-3',
    timestamp: '10/12/2026 - 14:05',
    period: '7d',
    user: 'Equipe de TI',
    room: 'Laboratório 02',
    floor: 'Subsolo',
    equipment: 'Ar-condicionado',
    action: 'Ligar',
    status: 'Sucesso'
  },
  {
    id: 'log-4',
    timestamp: '10/12/2026 - 13:50',
    period: '7d',
    user: 'Equipe de TI',
    room: 'Sala 101',
    floor: '1º Andar',
    equipment: 'Luz',
    action: 'Ligar',
    status: 'Sucesso'
  },
  {
    id: 'log-5',
    timestamp: '10/12/2026 - 13:42',
    period: '7d',
    user: 'Equipe de TI',
    room: 'Sala 003',
    floor: 'Subsolo',
    equipment: 'Porta',
    action: 'Fechar',
    status: 'Sucesso'
  },
  {
    id: 'log-6',
    timestamp: '10/12/2026 - 12:17',
    period: '7d',
    user: 'Equipe de TI',
    room: 'Laboratório 03',
    floor: 'Subsolo',
    equipment: 'Ar-condicionado',
    action: 'Desligar',
    status: 'Sucesso'
  },
  {
    id: 'log-7',
    timestamp: '10/12/2026 - 11:45',
    period: '7d',
    user: 'Carlos Mendes (TI)',
    room: 'Sala de Servidores (CPD)',
    floor: '3º Andar',
    equipment: 'Ar-condicionado',
    action: 'Alterar temperatura (18°C)',
    status: 'Sucesso'
  },
  {
    id: 'log-8',
    timestamp: '09/12/2026 - 18:10',
    period: '7d',
    user: 'Equipe de TI',
    room: 'Depósito',
    floor: 'Subsolo',
    equipment: 'Porta',
    action: 'Abrir',
    status: 'Falha'
  },
  {
    id: 'log-9',
    timestamp: '09/12/2026 - 16:30',
    period: '7d',
    user: 'Ana Beatriz (TI)',
    room: 'Auditório Principal',
    floor: '3º Andar',
    equipment: 'Luz',
    action: 'Ligar',
    status: 'Sucesso'
  },
  {
    id: 'log-10',
    timestamp: '08/12/2026 - 09:15',
    period: '30d',
    user: 'Carlos Mendes (TI)',
    room: 'Sala de Reunião',
    floor: 'Subsolo',
    equipment: 'Ar-condicionado',
    action: 'Ligar',
    status: 'Sucesso'
  },
  {
    id: 'log-11',
    timestamp: '05/12/2026 - 15:22',
    period: '30d',
    user: 'Equipe de TI',
    room: 'Laboratório de Redes',
    floor: '1º Andar',
    equipment: 'Porta',
    action: 'Fechar',
    status: 'Sucesso'
  },
  {
    id: 'log-12',
    timestamp: '02/12/2026 - 10:05',
    period: '30d',
    user: 'Ana Beatriz (TI)',
    room: 'Sala 201',
    floor: '2º Andar',
    equipment: 'Luz',
    action: 'Desligar',
    status: 'Sucesso'
  }
];

const FLOORS = ['Subsolo', '1º Andar', '2º Andar', '3º Andar'];

// ============================================================================
// 3. COMPONENTES AUXILIARES DE UI (ÍCONES DE AMBIENTE, ONDAS RODAPÉ, MODAIS)
// ============================================================================

const BottomWaveDecoration = () => (
  <div className="pointer-events-none select-none overflow-hidden w-full h-14 relative mt-auto shrink-0">
    <svg
      viewBox="0 0 1200 110"
      preserveAspectRatio="none"
      className="w-full h-full"
    >
      <path
        d="M520,110 C680,45 940,15 1200,45 L1200,110 Z"
        fill="#A6D9A1"
        fillOpacity="0.65"
      />
      <path
        d="M680,110 C860,55 1040,35 1200,5 L1200,110 Z"
        fill="#16834F"
        fillOpacity="0.88"
      />
    </svg>
  </div>
);

const RoomTypeIcon = ({ type, className = "w-6 h-6 text-[#086B43]" }) => {
  switch (type) {
    case 'lab':
      return (
        <div className="w-9 h-9 rounded-lg bg-[#E9F5EC] border border-[#086B43]/20 flex items-center justify-center shrink-0">
          <span className="text-[11px] font-extrabold text-[#086B43] tracking-tighter border-2 border-[#086B43] rounded px-1 leading-tight">
            01
          </span>
        </div>
      );
    case 'storage':
      return (
        <div className="w-9 h-9 rounded-lg bg-[#E9F5EC] border border-[#086B43]/20 flex items-center justify-center shrink-0">
          <Package className={className} />
        </div>
      );
    case 'meeting':
      return (
        <div className="w-9 h-9 rounded-lg bg-[#E9F5EC] border border-[#086B43]/20 flex items-center justify-center shrink-0">
          <Users className={className} />
        </div>
      );
    default:
      return (
        <div className="w-9 h-9 rounded-lg bg-[#E9F5EC] border border-[#086B43]/20 flex items-center justify-center shrink-0">
          <DoorClosed className={className} />
        </div>
      );
  }
};

// ============================================================================
// 4. COMPONENTE PRINCIPAL DA APLICAÇÃO (AUTOCET)
// ============================================================================

export default function App() {
  // Navegação principal: 'login' | 'dashboard' | 'floors' | 'room-control' | 'history' | 'profile'
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [selectedFloor, setSelectedFloor] = useState('Subsolo');
  const [selectedRoomId, setSelectedRoomId] = useState('sub-lab-01');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Estado dos Ambientes (IoT Simulation State)
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [lastSync, setLastSync] = useState('10/12/2026 às 14:35');
  const [loadingAction, setLoadingAction] = useState(null); // ex: 'light', 'door', 'ac', 'temp'

  // Estado do Usuário Autenticado (Tela 3 - Meu Perfil)
  const [userProfile, setUserProfile] = useState({
    name: 'Equipe de TI',
    email: 'ti@unicet.edu.br',
    role: 'Técnico de TI',
    avatarColor: '#086B43',
    avatarInitials: 'TI'
  });

  // Estado do Login (Tela 1)
  const [loginUsername, setLoginUsername] = useState('ti@unicet.edu.br');
  const [loginPassword, setLoginPassword] = useState('unicet2026');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // Filtros da Tela 4 (Seleção de Andares e Ambientes)
  const [roomSearchQuery, setRoomSearchQuery] = useState('');
  const [roomStatusFilter, setRoomStatusFilter] = useState('all'); // 'all' | 'online' | 'offline'

  // Filtros e Paginação da Tela 6 (Histórico)
  const [historyPeriod, setHistoryPeriod] = useState('7d'); // 'today' | '7d' | '30d' | 'all'
  const [historySearchRoom, setHistorySearchRoom] = useState('');
  const [historyEquipmentFilter, setHistoryEquipmentFilter] = useState('Todos');
  const [historyUserFilter, setHistoryUserFilter] = useState('Todos');
  const [historyPage, setHistoryPage] = useState(1);
  const ITEMS_PER_PAGE = 6;

  // Modais e Notificações
  const [toast, setToast] = useState(null);
  const [confirmModal, setConfirmModal] = useState(null); // { title, description, confirmLabel, onConfirm, danger }
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [architectureModalOpen, setArchitectureModalOpen] = useState(false);

  // Formulário de Alteração de Senha
  const [pwdForm, setPwdForm] = useState({ current: '', next: '', confirm: '' });

  // Helper para exibir feedback visual (Toast)
  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(timer);
  }, [toast]);

  // Ambiente selecionado atualmente na Tela 5
  const selectedRoom = useMemo(
    () => rooms.find((r) => r.id === selectedRoomId) || rooms[0],
    [rooms, selectedRoomId]
  );

  // Indicadores calculados em tempo real para o Dashboard (Tela 2)
  const metrics = useMemo(() => {
    const total = rooms.length;
    const onlineCount = rooms.filter((r) => r.online).length;
    const offlineCount = total - onlineCount;
    const lightsOn = rooms.filter((r) => r.light).length;
    const lightsOff = total - lightsOn;
    const doorsClosed = rooms.filter((r) => !r.doorOpen).length;
    const doorsOpen = total - doorsClosed;
    const acOn = rooms.filter((r) => r.acOn).length;
    const acOff = total - acOn;

    return {
      total,
      onlineCount,
      offlineCount,
      lightsOn,
      lightsOff,
      doorsClosed,
      doorsOpen,
      acOn,
      acOff
    };
  }, [rooms]);

  // Ambientes filtrados para o andar selecionado na Tela 4
  const floorRooms = useMemo(() => {
    return rooms.filter((room) => {
      const matchesFloor = room.floor === selectedFloor;
      const matchesSearch = room.name
        .toLowerCase()
        .includes(roomSearchQuery.trim().toLowerCase());
      const matchesStatus =
        roomStatusFilter === 'all' ||
        (roomStatusFilter === 'online' && room.online) ||
        (roomStatusFilter === 'offline' && !room.online);
      return matchesFloor && matchesSearch && matchesStatus;
    });
  }, [rooms, selectedFloor, roomSearchQuery, roomStatusFilter]);

  // Histórico filtrado e paginado para a Tela 6
  const filteredLogs = useMemo(() => {
    return logs.filter((item) => {
      const matchesPeriod =
        historyPeriod === 'all' ||
        (historyPeriod === '7d' && item.period === '7d') ||
        (historyPeriod === '30d' && (item.period === '7d' || item.period === '30d'));
      const matchesRoom = item.room
        .toLowerCase()
        .includes(historySearchRoom.trim().toLowerCase());
      const matchesEquip =
        historyEquipmentFilter === 'Todos' ||
        item.equipment === historyEquipmentFilter;
      const matchesUser =
        historyUserFilter === 'Todos' || item.user === historyUserFilter;
      return matchesPeriod && matchesRoom && matchesEquip && matchesUser;
    });
  }, [logs, historyPeriod, historySearchRoom, historyEquipmentFilter, historyUserFilter]);

  const totalHistoryPages = Math.max(
    1,
    Math.ceil(filteredLogs.length / ITEMS_PER_PAGE)
  );
  const paginatedLogs = useMemo(() => {
    const start = (historyPage - 1) * ITEMS_PER_PAGE;
    return filteredLogs.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredLogs, historyPage]);

  // Formata data/hora atual para novos logs
  const getCurrentTimestamp = () => {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `10/12/2026 - ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  };

  // Registra ação no Histórico e atualiza timestamp do sistema
  const registerAuditLog = (room, equipment, action, status = 'Sucesso') => {
    const timeStr = getCurrentTimestamp();
    const newEntry = {
      id: `log-${Date.now()}`,
      timestamp: timeStr,
      period: '7d',
      user: userProfile.name,
      room: room.name,
      floor: room.floor,
      equipment,
      action,
      status
    };
    setLogs((prev) => [newEntry, ...prev]);
    setLastSync(timeStr.replace(' - ', ' às '));
  };

  // Executa comando simulado IoT com feedback de carregamento
  const executeRoomCommand = (roomId, commandType, nextValue, customLabel) => {
    const targetRoom = rooms.find((r) => r.id === roomId);
    if (!targetRoom) return;

    if (!targetRoom.online && commandType !== 'toggleOnline') {
      showToast(
        `Falha de comunicação: ${targetRoom.name} está Offline no momento.`,
        'error'
      );
      registerAuditLog(targetRoom, customLabel.equip, customLabel.action, 'Falha');
      return;
    }

    setLoadingAction(commandType);
    setTimeout(() => {
      setRooms((prev) =>
        prev.map((r) => {
          if (r.id !== roomId) return r;
          if (commandType === 'light') return { ...r, light: nextValue };
          if (commandType === 'door') return { ...r, doorOpen: nextValue };
          if (commandType === 'ac') return { ...r, acOn: nextValue };
          if (commandType === 'temp') return { ...r, acTemp: nextValue };
          if (commandType === 'toggleOnline') return { ...r, online: nextValue };
          return r;
        })
      );
      setLoadingAction(null);

      if (commandType === 'toggleOnline') {
        showToast(
          `${targetRoom.name} agora está ${nextValue ? 'Online' : 'Offline (Simulação)'}.`,
          nextValue ? 'success' : 'warning'
        );
      } else {
        registerAuditLog(
          targetRoom,
          customLabel.equip,
          customLabel.action,
          'Sucesso'
        );
        showToast(
          `[Simulação IoT] ${customLabel.equip} — ${customLabel.action} em ${targetRoom.name}.`,
          'success'
        );
      }
    }, 360);
  };

  // Handler de Login (Tela 1)
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    if (!loginUsername.trim() || !loginPassword.trim()) {
      setLoginError('Por favor, preencha o usuário institucional e a senha.');
      return;
    }
    if (loginPassword.length < 4) {
      setLoginError('Credenciais inválidas. Verifique sua senha da equipe de TI.');
      return;
    }
    setIsAuthenticating(true);
    setTimeout(() => {
      setIsAuthenticating(false);
      setCurrentScreen('dashboard');
      showToast('Autenticação realizada com sucesso. Bem-vindo ao AUTOCET!', 'success');
    }, 450);
  };

  // Solicitação de Logout com confirmação (Requisito 3)
  const requestLogout = () => {
    setUserDropdownOpen(false);
    setMobileMenuOpen(false);
    setConfirmModal({
      title: 'Sair do sistema AUTOCET?',
      description:
        'Sua sessão administrativa da equipe de TI será encerrada e você retornará para a tela de login.',
      confirmLabel: 'Confirmar saída',
      danger: true,
      onConfirm: () => {
        setConfirmModal(null);
        setCurrentScreen('login');
        showToast('Sessão encerrada com segurança.', 'info');
      }
    });
  };

  // Navegação rápida para um andar específico (Dashboard -> Tela 4)
  const openFloorEnvironments = (floorName) => {
    setSelectedFloor(floorName);
    setRoomSearchQuery('');
    setCurrentScreen('floors');
  };

  // Navegação rápida para controle de um ambiente (Tela 4 -> Tela 5)
  const openRoomControl = (room) => {
    setSelectedRoomId(room.id);
    setSelectedFloor(room.floor);
    setCurrentScreen('room-control');
  };

  // ==========================================================================
  // RENDERIZAÇÃO: 1. TELA DE LOGIN
  // ==========================================================================
  const renderLoginScreen = () => (
    <div className="min-h-screen w-full bg-[#F5F7F6] flex flex-col justify-between relative overflow-hidden">
      {/* Decoração Superior Esquerda fiel à Tela 1 da imagem */}
      <div className="pointer-events-none select-none absolute top-0 left-0 w-72 h-40">
        <svg viewBox="0 0 300 170" className="w-full h-full">
          <path d="M0,0 L240,0 C160,45 90,95 0,165 Z" fill="#A6D9A1" fillOpacity="0.55" />
          <path d="M0,0 L165,0 C110,35 55,65 0,115 Z" fill="#16834F" fillOpacity="0.85" />
        </svg>
      </div>

      {/* Seletor rápido de telas no topo para avaliação imediata de todas as 6 telas */}
      <div className="relative z-20 bg-[#064E31] text-white px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#A6D9A1]/20 text-[#A6D9A1] font-semibold">
            <Terminal className="w-3.5 h-3.5" /> Modo Simulação IoT Ativo
          </span>
          <span className="hidden sm:inline text-white/80">
            Navegue livremente pelas 6 telas oficiais da referência:
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          {[
            { id: 'login', label: '1. Login' },
            { id: 'dashboard', label: '2. Dashboard' },
            { id: 'profile', label: '3. Meu Perfil' },
            { id: 'floors', label: '4. Andares e Salas' },
            { id: 'room-control', label: '5. Controle do Ambiente' },
            { id: 'history', label: '6. Histórico' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentScreen(tab.id)}
              className={`px-2.5 py-1 rounded font-medium transition-colors ${
                currentScreen === tab.id
                  ? 'bg-[#A6D9A1] text-[#064E31] font-bold'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Área Central dividida em 2 colunas: Identidade Institucional à Esquerda | Formulário à Direita */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-8 relative z-10">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Coluna Esquerda: Identidade Institucional + Foto da Fachada UNI-CET */}
          <div className="lg:col-span-6 flex flex-col items-center text-center">
            <img
              src="data:image/png;base64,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"
              alt="Logotipo UNI-CET Faculdade"
              className="h-28 w-auto object-contain mb-3 mix-blend-multiply"
            />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#086B43] tracking-tight">
              AUTOCET
            </h1>
            <p className="text-base sm:text-lg font-bold text-[#26352E] mt-0.5">
              Sistema de Automação UNI-CET
            </p>
            <p className="text-sm text-[#26352E]/80 mt-2 max-w-sm">
              Tecnologia a serviço da nossa instituição.
            </p>

            {/* Fachada Institucional da UNI-CET extraída da imagem de referência */}
            <div className="mt-6 w-full max-w-md rounded-2xl overflow-hidden shadow-md border border-[#086B43]/15 bg-white relative">
              <img
                src="data:image/jpeg;base64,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"
                alt="Campus UNI-CET Faculdade"
                className="w-full h-52 sm:h-60 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#086B43]/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-medium bg-[#086B43]/85 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                <span className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#A6D9A1]" />
                  Campus Sede — UNI-CET Faculdade
                </span>
                <span className="text-[#A6D9A1] font-semibold">IoT Ready</span>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Card de Autenticação */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-7 sm:p-10">
              <div className="text-center mb-7">
                <h2 className="text-2xl font-bold text-[#26352E]">
                  Acesse o sistema
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Faça login para continuar
                </p>
              </div>

              {loginError && (
                <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-red-700 text-xs font-medium">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#26352E] mb-1.5">
                    Usuário
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#086B43] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={loginUsername}
                      onChange={(e) => setLoginUsername(e.target.value)}
                      placeholder="Usuário ou e-mail institucional"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-[#F5F7F6]/60 text-sm text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#26352E] mb-1.5">
                    Senha
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#086B43] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Senha"
                      className="w-full pl-10 pr-11 py-3 rounded-xl border border-gray-200 bg-[#F5F7F6]/60 text-sm text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#086B43] p-1"
                      title={showPassword ? 'Ocultar senha' : 'Visualizar senha'}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isAuthenticating}
                  className="w-full mt-2 py-3.5 px-6 rounded-xl bg-[#086B43] hover:bg-[#16834F] active:scale-[0.99] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isAuthenticating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Autenticando...
                    </>
                  ) : (
                    <>
                      <ArrowRight className="w-4 h-4" />
                      Entrar
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-gray-100 text-center">
                <p className="text-xs text-gray-500 font-medium flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#086B43]" />
                  Acesso exclusivo para a equipe de TI.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomWaveDecoration />
    </div>
  );

  // ==========================================================================
  // RENDERIZAÇÃO: 2. DASHBOARD — TELA PRINCIPAL
  // ==========================================================================
  const renderDashboardScreen = () => (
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
                  {Math.round((metrics.lightsOn / metrics.total) * 100)}%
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
                  {Math.round((metrics.lightsOff / metrics.total) * 100)}%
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
            Ver todos os 20 ambientes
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
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                    room.online
                      ? 'bg-[#E9F5EC] text-[#086B43]'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      room.online ? 'bg-[#16834F]' : 'bg-red-600'
                    }`}
                  />
                  {room.online ? 'Online' : 'Offline'}
                </span>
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

  // ==========================================================================
  // RENDERIZAÇÃO: 3. TELA MEU PERFIL
  // ==========================================================================
  const renderProfileScreen = () => {
    const avatarColors = ['#086B43', '#16834F', '#0F5132', '#1B4332', '#2D6A4F'];
    return (
      <div className="max-w-2xl">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#26352E]">Meu perfil</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Informações da sua conta
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-sm p-6 sm:p-8 space-y-6">
          {/* Avatar + Botão Alterar Foto */}
          <div className="flex flex-wrap items-center gap-5">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-inner relative overflow-hidden border-4 border-[#E9F5EC]"
              style={{ backgroundColor: userProfile.avatarColor }}
            >
              <User className="w-10 h-10 text-white" />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const currentIndex = avatarColors.indexOf(userProfile.avatarColor);
                  const nextColor =
                    avatarColors[(currentIndex + 1) % avatarColors.length];
                  setUserProfile((prev) => ({ ...prev, avatarColor: nextColor }));
                  showToast('Foto/avatar do perfil atualizado com sucesso.', 'success');
                }}
                className="px-4 py-2 rounded-xl border border-gray-200 bg-[#F5F7F6] hover:bg-[#E9F5EC] hover:border-[#086B43] text-xs font-semibold text-[#26352E] transition-colors flex items-center gap-2"
              >
                <Camera className="w-4 h-4 text-[#086B43]" />
                Alterar foto
              </button>
              <span className="text-xs text-gray-400">
                Credencial verificada — Equipe de TI UNI-CET
              </span>
            </div>
          </div>

          {/* Campos: Nome, Email, Cargo */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Nome
              </label>
              <input
                type="text"
                value={userProfile.name}
                onChange={(e) =>
                  setUserProfile((prev) => ({ ...prev, name: e.target.value }))
                }
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]/70 text-sm font-medium text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={userProfile.email}
                onChange={(e) =>
                  setUserProfile((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]/70 text-sm font-medium text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Cargo
              </label>
              <input
                type="text"
                value={userProfile.role}
                onChange={(e) =>
                  setUserProfile((prev) => ({ ...prev, role: e.target.value }))
                }
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]/70 text-sm font-medium text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
              />
            </div>
          </div>

          {/* Ações de Conta: Alterar Senha e Sair do Sistema (idênticas à Tela 3 da referência) */}
          <div className="pt-2 space-y-3">
            <button
              type="button"
              onClick={() => setPasswordModalOpen(true)}
              className="w-full px-4 py-3.5 rounded-xl border border-gray-200 hover:border-[#086B43] bg-white hover:bg-[#F5F7F6]/60 flex items-center justify-between text-sm font-semibold text-[#26352E] transition-all group"
            >
              <span className="flex items-center gap-3">
                <Lock className="w-4 h-4 text-[#086B43]" />
                Alterar senha
              </span>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#086B43] group-hover:translate-x-0.5 transition-all" />
            </button>

            <button
              type="button"
              onClick={requestLogout}
              className="w-full px-4 py-3.5 rounded-xl border border-gray-200 hover:border-red-300 bg-white hover:bg-red-50/40 flex items-center justify-between text-sm font-semibold text-[#26352E] hover:text-red-700 transition-all group"
            >
              <span className="flex items-center gap-3">
                <LogOut className="w-4 h-4 text-[#086B43] group-hover:text-red-600" />
                Sair do sistema
              </span>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-red-600 group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ==========================================================================
  // RENDERIZAÇÃO: 4. TELA DE SELEÇÃO DE ANDARES E AMBIENTES
  // ==========================================================================
  const renderFloorsAndRoomsScreen = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#26352E]">
          Controles dos ambientes
        </h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Selecione o andar e o ambiente que deseja controlar.
        </p>
      </div>

      {/* Cards de Seleção dos 4 Andares (fiel à Tela 4 da referência) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {FLOORS.map((floorName) => {
          const isSelected = selectedFloor === floorName;
          return (
            <button
              key={floorName}
              onClick={() => setSelectedFloor(floorName)}
              className={`rounded-2xl p-4 border text-center transition-all flex flex-col items-center justify-center ${
                isSelected
                  ? 'bg-[#E9F5EC] border-2 border-[#086B43] shadow-sm'
                  : 'bg-white border-gray-200 hover:border-[#086B43]/50 hover:bg-[#F5F7F6]/60'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 ${
                  isSelected
                    ? 'bg-[#086B43] text-white'
                    : 'bg-[#E9F5EC] text-[#086B43]'
                }`}
              >
                <Layers className="w-5 h-5" />
              </div>
              <span
                className={`text-sm font-bold ${
                  isSelected ? 'text-[#086B43]' : 'text-[#26352E]'
                }`}
              >
                {floorName}
              </span>
            </button>
          );
        })}
      </div>

      {/* Cabeçalho da Lista de Ambientes do Andar + Busca */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-[#26352E]">
            Ambientes do {selectedFloor}
          </h3>

          <div className="flex items-center gap-1.5 text-xs">
            {['all', 'online', 'offline'].map((st) => (
              <button
                key={st}
                onClick={() => setRoomStatusFilter(st)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  roomStatusFilter === st
                    ? 'bg-[#086B43] text-white'
                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {st === 'all'
                  ? 'Todos'
                  : st === 'online'
                  ? 'Online'
                  : 'Offline'}
              </button>
            ))}
          </div>
        </div>

        {/* Barra de Pesquisa por Sala ou Laboratório */}
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={roomSearchQuery}
            onChange={(e) => setRoomSearchQuery(e.target.value)}
            placeholder="Busque por sala ou laboratório..."
            className="w-full pl-11 pr-10 py-3 rounded-xl border border-gray-200 bg-white text-sm text-[#26352E] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#086B43]"
          />
          {roomSearchQuery && (
            <button
              onClick={() => setRoomSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Grid de Ambientes (2 colunas no desktop como na Tela 4 da referência, 1 coluna no mobile) */}
      {floorRooms.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center">
          <p className="text-sm font-semibold text-[#26352E]">
            Nenhum ambiente encontrado no {selectedFloor}.
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Verifique o termo pesquisado ou limpe os filtros ativos.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {floorRooms.map((room) => (
            <button
              key={room.id}
              onClick={() => openRoomControl(room)}
              className="group bg-white hover:bg-[#F5F7F6]/60 rounded-xl px-4 py-3.5 border border-gray-200 hover:border-[#086B43] shadow-sm hover:shadow transition-all flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <RoomTypeIcon type={room.type} />
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-[#26352E] group-hover:text-[#086B43] transition-colors truncate">
                    {room.name}
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-0.5 flex items-center gap-2">
                    <span>Luz: {room.light ? 'Ligada' : 'Desl.'}</span>
                    <span>•</span>
                    <span>Porta: {room.doorOpen ? 'Aberta' : 'Fechada'}</span>
                    <span>•</span>
                    <span>AC: {room.acOn ? `${room.acTemp}°C` : 'Desl.'}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                    room.online
                      ? 'bg-[#E9F5EC] text-[#086B43]'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      room.online ? 'bg-[#16834F]' : 'bg-red-600'
                    }`}
                  />
                  {room.online ? 'Online' : 'Offline'}
                </span>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#086B43] group-hover:translate-x-0.5 transition-all" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );

  // ==========================================================================
  // RENDERIZAÇÃO: 5. TELA DE CONTROLE DO AMBIENTE
  // ==========================================================================
  const renderRoomControlScreen = () => {
    const room = selectedRoom;

    return (
      <div className="space-y-6">
        {/* Link Voltar + Cabeçalho do Ambiente Selecionado */}
        <div>
          <button
            onClick={() => setCurrentScreen('floors')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#086B43] mb-2 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Voltar
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-xl sm:text-2xl font-bold text-[#26352E]">
                  {room.name} — {room.floor}
                </h2>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                    room.online
                      ? 'bg-[#E9F5EC] text-[#086B43]'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      room.online ? 'bg-[#16834F]' : 'bg-red-600'
                    }`}
                  />
                  {room.online ? 'Online' : 'Offline'}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-0.5">
                Controle dos equipamentos deste ambiente
              </p>
            </div>

            {/* Simulador de Conectividade do Controlador IoT (Permite testar o estado Offline exigido no item 5) */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  executeRoomCommand(room.id, 'toggleOnline', !room.online)
                }
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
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
              <div className="text-xs">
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
              className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
            >
              Reconectar Controlador
            </button>
          </div>
        )}

        {/* Três Cards Principais: Iluminação | Porta | Ar-condicionado (Fiel à Tela 5 da referência) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Iluminação */}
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
                {!room.online ? (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700">
                    <span className="w-2 h-2 rounded-full bg-red-600" />
                    Offline
                  </span>
                ) : (
                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold ${
                      room.light
                        ? 'bg-[#E9F5EC] text-[#086B43]'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        room.light ? 'bg-[#16834F]' : 'bg-gray-400'
                      }`}
                    />
                    {room.light ? 'Ligada' : 'Desligada'}
                  </span>
                )}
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

          {/* Card 2: Porta */}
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

              <h3 className="text-lg font-bold text-[#26352E]">Porta</h3>

              {/* Badge de Status Atual */}
              <div className="mt-3">
                {!room.online ? (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700">
                    <span className="w-2 h-2 rounded-full bg-red-600" />
                    Offline
                  </span>
                ) : (
                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold ${
                      !room.doorOpen
                        ? 'bg-[#E9F5EC] text-[#086B43]'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        !room.doorOpen ? 'bg-[#16834F]' : 'bg-amber-500'
                      }`}
                    />
                    {room.doorOpen ? 'Aberta' : 'Fechada'}
                  </span>
                )}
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
                className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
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
                className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
                  room.doorOpen
                    ? 'bg-[#086B43] hover:bg-[#16834F] text-white shadow-sm'
                    : 'bg-[#F5F7F6] hover:bg-[#E9F5EC] text-[#26352E] border border-gray-200'
                }`}
              >
                Fechar
              </button>
            </div>
          </div>

          {/* Card 3: Ar-condicionado */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200/90 shadow-sm flex flex-col items-center text-center justify-between">
            <div className="flex flex-col items-center w-full">
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 transition-colors ${
                  !room.online
                    ? 'bg-red-50 text-red-500'
                    : room.acOn
                    ? 'bg-[#E9F5EC] text-[#086B43]'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                <Snowflake className="w-9 h-9" />
              </div>

              <h3 className="text-lg font-bold text-[#26352E]">
                Ar-condicionado
              </h3>

              {/* Badge de Status Atual + Toggle Ligar/Desligar */}
              <div className="mt-3 flex items-center gap-2">
                {!room.online ? (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700">
                    <span className="w-2 h-2 rounded-full bg-red-600" />
                    Offline
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      executeRoomCommand(room.id, 'ac', !room.acOn, {
                        equip: 'Ar-condicionado',
                        action: room.acOn ? 'Desligar' : 'Ligar'
                      })
                    }
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold transition-all ${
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
                  disabled={!room.acOn || room.acTemp <= 16}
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
                  disabled={!room.acOn || room.acTemp >= 28}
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
        </div>

        {/* Indicador de operação em andamento */}
        {loadingAction && (
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#086B43] bg-[#E9F5EC] py-2 px-4 rounded-xl">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            Operação em andamento: enviando comando ao controlador do ambiente...
          </div>
        )}

        {/* Seção Inferior: Status atual (Resumo visual dos estados dos equipamentos daquele ambiente) */}
        <div className="pt-2">
          <h3 className="text-base font-bold text-[#26352E] mb-3.5">
            Status atual
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Resumo Iluminação */}
            <div className="bg-white rounded-xl p-4 border border-gray-200/90 shadow-sm flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E9F5EC] text-[#086B43] flex items-center justify-center shrink-0">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#26352E]">Iluminação</p>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold mt-1 ${
                    !room.online
                      ? 'bg-red-50 text-red-700'
                      : room.light
                      ? 'bg-[#E9F5EC] text-[#086B43]'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      !room.online
                        ? 'bg-red-600'
                        : room.light
                        ? 'bg-[#16834F]'
                        : 'bg-gray-400'
                    }`}
                  />
                  {!room.online ? 'Offline' : room.light ? 'Ligada' : 'Desligada'}
                </span>
              </div>
            </div>

            {/* Resumo Porta */}
            <div className="bg-white rounded-xl p-4 border border-gray-200/90 shadow-sm flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E9F5EC] text-[#086B43] flex items-center justify-center shrink-0">
                <DoorClosed className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#26352E]">Porta</p>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold mt-1 ${
                    !room.online
                      ? 'bg-red-50 text-red-700'
                      : !room.doorOpen
                      ? 'bg-[#E9F5EC] text-[#086B43]'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      !room.online
                        ? 'bg-red-600'
                        : !room.doorOpen
                        ? 'bg-[#16834F]'
                        : 'bg-amber-500'
                    }`}
                  />
                  {!room.online
                    ? 'Offline'
                    : room.doorOpen
                    ? 'Aberta'
                    : 'Fechada'}
                </span>
              </div>
            </div>

            {/* Resumo Ar-condicionado */}
            <div className="bg-white rounded-xl p-4 border border-gray-200/90 shadow-sm flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E9F5EC] text-[#086B43] flex items-center justify-center shrink-0">
                <Snowflake className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#26352E]">
                  Ar-condicionado
                </p>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold mt-1 ${
                    !room.online
                      ? 'bg-red-50 text-red-700'
                      : room.acOn
                      ? 'bg-[#E9F5EC] text-[#086B43]'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      !room.online
                        ? 'bg-red-600'
                        : room.acOn
                        ? 'bg-[#16834F]'
                        : 'bg-gray-400'
                    }`}
                  />
                  {!room.online
                    ? 'Offline'
                    : room.acOn
                    ? `${room.acTemp}°C`
                    : 'Desligado'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ==========================================================================
  // RENDERIZAÇÃO: 6. TELA DE HISTÓRICO
  // ==========================================================================
  const renderHistoryScreen = () => {
    const uniqueUsers = ['Todos', ...Array.from(new Set(logs.map((l) => l.user)))];
    const equipmentOptions = ['Todos', 'Luz', 'Porta', 'Ar-condicionado'];

    return (
      <div className="space-y-6">
        {/* Cabeçalho + Seletor de Período (Últimos 7 dias) como na Tela 6 da referência */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#26352E]">Histórico</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Registro das ações realizadas no sistema
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={historyPeriod}
              onChange={(e) => {
                setHistoryPeriod(e.target.value);
                setHistoryPage(1);
              }}
              className="px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs font-semibold text-[#26352E] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#086B43]"
            >
              <option value="7d">Últimos 7 dias</option>
              <option value="30d">Últimos 30 dias</option>
              <option value="all">Todo o período</option>
            </select>
          </div>
        </div>

        {/* Barra de Filtros exigida: Pesquisa por ambiente, Filtro por equipamento, Filtro por usuário */}
        <div className="bg-white rounded-2xl p-4 border border-gray-200/90 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={historySearchRoom}
              onChange={(e) => {
                setHistorySearchRoom(e.target.value);
                setHistoryPage(1);
              }}
              placeholder="Pesquisar por ambiente..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 bg-[#F5F7F6]/60 text-xs text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400 shrink-0" />
            <select
              value={historyEquipmentFilter}
              onChange={(e) => {
                setHistoryEquipmentFilter(e.target.value);
                setHistoryPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-[#F5F7F6]/60 text-xs text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
            >
              {equipmentOptions.map((eq) => (
                <option key={eq} value={eq}>
                  Equipamento: {eq}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-gray-400 shrink-0" />
            <select
              value={historyUserFilter}
              onChange={(e) => {
                setHistoryUserFilter(e.target.value);
                setHistoryPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-[#F5F7F6]/60 text-xs text-[#26352E] focus:outline-none focus:ring-2 focus:ring-[#086B43] focus:bg-white"
            >
              {uniqueUsers.map((u) => (
                <option key={u} value={u}>
                  Usuário: {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tabela de Histórico (Desktop/Tablet) + Cards Responsivos (Mobile) */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-sm overflow-hidden">
          {paginatedLogs.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm font-bold text-[#26352E]">
                Nenhum registro encontrado para os filtros selecionados.
              </p>
              <button
                onClick={() => {
                  setHistoryPeriod('all');
                  setHistorySearchRoom('');
                  setHistoryEquipmentFilter('Todos');
                  setHistoryUserFilter('Todos');
                  setHistoryPage(1);
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-[#E9F5EC] text-[#086B43] text-xs font-semibold"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <>
              {/* Tabela Desktop */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F5F7F6] border-b border-gray-200 text-[11px] font-bold text-[#26352E] uppercase tracking-wider">
                      <th className="py-3.5 px-5">Data e Hora</th>
                      <th className="py-3.5 px-4">Usuário</th>
                      <th className="py-3.5 px-4">Ambiente</th>
                      <th className="py-3.5 px-4">Equipamento</th>
                      <th className="py-3.5 px-4">Ação</th>
                      <th className="py-3.5 px-5 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-xs text-[#26352E]">
                    {paginatedLogs.map((log) => (
                      <tr
                        key={log.id}
                        className="hover:bg-[#F5F7F6]/60 transition-colors"
                      >
                        <td className="py-3.5 px-5 font-medium text-gray-600 whitespace-nowrap">
                          {log.timestamp}
                        </td>
                        <td className="py-3.5 px-4 font-medium">{log.user}</td>
                        <td className="py-3.5 px-4 font-semibold text-[#086B43]">
                          {log.room}
                        </td>
                        <td className="py-3.5 px-4">{log.equipment}</td>
                        <td className="py-3.5 px-4 font-medium">{log.action}</td>
                        <td className="py-3.5 px-5 text-right">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                              log.status === 'Sucesso'
                                ? 'bg-[#E9F5EC] text-[#086B43]'
                                : 'bg-red-50 text-red-700'
                            }`}
                          >
                            {log.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Lista de Cards Adaptada para Mobile (Requisito 4) */}
              <div className="md:hidden divide-y divide-gray-100">
                {paginatedLogs.map((log) => (
                  <div key={log.id} className="p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#086B43]">
                        {log.room}
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          log.status === 'Sucesso'
                            ? 'bg-[#E9F5EC] text-[#086B43]'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {log.status}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#26352E]">
                      {log.equipment} — {log.action}
                    </p>
                    <div className="flex items-center justify-between text-[11px] text-gray-500">
                      <span>{log.user}</span>
                      <span>{log.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Paginação Inferior idêntica à Tela 6 da referência (< 1 2 3 >) */}
          <div className="px-5 py-3.5 bg-[#F5F7F6]/50 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-gray-500">
              Exibindo {paginatedLogs.length} de {filteredLogs.length} registros
            </span>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setHistoryPage((p) => Math.max(1, p - 1))}
                disabled={historyPage === 1}
                className="w-8 h-8 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-600 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: Math.max(3, totalHistoryPages) }, (_, idx) => idx + 1).map(
                (pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() =>
                      setHistoryPage(Math.min(pageNum, totalHistoryPages))
                    }
                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${
                      historyPage === pageNum
                        ? 'bg-[#086B43] text-white shadow-sm'
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              )}

              <button
                onClick={() =>
                  setHistoryPage((p) => Math.min(totalHistoryPages, p + 1))
                }
                disabled={historyPage === totalHistoryPages}
                className="w-8 h-8 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-600 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Se estiver na Tela 1 (Login), renderiza o layout split-screen de Login
  if (currentScreen === 'login') {
    return (
      <>
        {renderLoginScreen()}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#26352E] text-white px-4 py-3 rounded-xl shadow-xl border border-white/10 flex items-center gap-3 text-xs font-medium">
            <CheckCircle2 className="w-4 h-4 text-[#A6D9A1] shrink-0" />
            <span>{toast.message}</span>
          </div>
        )}
      </>
    );
  }

  // Determina qual item do menu lateral está ativo
  const activeNavGroup =
    currentScreen === 'dashboard'
      ? 'inicio'
      : currentScreen === 'profile'
      ? 'perfil'
      : 'controles';

  // ==========================================================================
  // RENDERIZAÇÃO: SHELL ADMINISTRATIVO PADRÃO (TELAS 2, 3, 4, 5 e 6)
  // ==========================================================================
  return (
    <div className="min-h-screen w-full bg-[#F5F7F6] flex flex-col">
      {/* Barra Superior de Demonstração (Permite alternar instantaneamente entre as 6 telas da referência) */}
      <div className="bg-[#053B25] text-white px-4 py-1.5 text-xs flex flex-wrap items-center justify-between gap-2 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#A6D9A1]/20 text-[#A6D9A1] font-semibold text-[11px]">
            <Terminal className="w-3 h-3" /> Simulação Funcional IoT
          </span>
          <span className="hidden md:inline text-white/75 text-[11px]">
            Acesso rápido às 6 telas da imagem de referência:
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {[
            { id: 'login', label: '1. Login' },
            { id: 'dashboard', label: '2. Tela Principal' },
            { id: 'profile', label: '3. Meu Perfil' },
            { id: 'floors', label: '4. Seleção de Andar e Salas' },
            { id: 'room-control', label: '5. Controle do Ambiente' },
            { id: 'history', label: '6. Histórico' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentScreen(tab.id)}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                currentScreen === tab.id
                  ? 'bg-[#A6D9A1] text-[#053B25] font-bold'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button
            onClick={() => setArchitectureModalOpen(true)}
            className="ml-1 px-2.5 py-1 rounded text-[11px] font-semibold bg-[#16834F] hover:bg-[#086B43] text-white flex items-center gap-1"
            title="Ver arquitetura técnica e guia de integração IoT"
          >
            <Info className="w-3 h-3" /> Arquitetura
          </button>
        </div>
      </div>

      <div className="flex-1 flex relative">
        {/* MENU LATERAL PADRONIZADO (Fiel às Telas 2 a 6 da imagem de referência) */}
        <aside className="hidden lg:flex w-60 bg-[#086B43] text-white flex-col justify-between shrink-0 select-none shadow-lg">
          <div>
            {/* Topo do Menu Lateral com Logotipo Institucional UNI-CET */}
            <div className="pt-7 pb-6 px-6 flex flex-col items-center border-b border-white/10">
              <UnicetBrandVertical light={true} size="md" />
            </div>

            {/* Links Principais: Início, Controles, Meu perfil (+ atalho Histórico) */}
            <nav className="mt-5 px-3 space-y-1.5">
              <button
                onClick={() => setCurrentScreen('dashboard')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  activeNavGroup === 'inicio'
                    ? 'bg-[#16834F] text-white shadow-sm'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Home className="w-4 h-4 shrink-0" />
                <span>Início</span>
              </button>

              <button
                onClick={() => setCurrentScreen('floors')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  currentScreen === 'floors' || currentScreen === 'room-control'
                    ? 'bg-[#16834F] text-white shadow-sm'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Sliders className="w-4 h-4 shrink-0" />
                <span>Controles</span>
              </button>

              <button
                onClick={() => setCurrentScreen('profile')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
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
                <p className="px-4 text-[10px] font-bold uppercase tracking-wider text-[#A6D9A1]/80 mb-1.5">
                  Auditoria & Logs
                </p>
                <button
                  onClick={() => setCurrentScreen('history')}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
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
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-white transition-colors"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>Sair</span>
            </button>
          </div>
        </aside>

        {/* DRAWER LATERAL MOBILE (Requisito 4 - Responsividade) */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative w-64 bg-[#086B43] text-white flex flex-col justify-between h-full z-10 shadow-2xl">
              <div>
                <div className="p-5 flex items-center justify-between border-b border-white/10">
                  <UnicetBrandVertical light={true} size="sm" />
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg bg-white/10 text-white"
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
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
                      currentScreen === 'dashboard'
                        ? 'bg-[#16834F] text-white'
                        : 'text-white/85'
                    }`}
                  >
                    <Home className="w-4 h-4" />
                    <span>Início</span>
                  </button>

                  <button
                    onClick={() => {
                      setCurrentScreen('floors');
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
                      currentScreen === 'floors' ||
                      currentScreen === 'room-control'
                        ? 'bg-[#16834F] text-white'
                        : 'text-white/85'
                    }`}
                  >
                    <Sliders className="w-4 h-4" />
                    <span>Controles</span>
                  </button>

                  <button
                    onClick={() => {
                      setCurrentScreen('profile');
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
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
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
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
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-white/90 hover:bg-white/10"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sair</span>
                </button>
              </div>
            </aside>
          </div>
        )}

        {/* ÁREA PRINCIPAL DE CONTEÚDO */}
        <div className="flex-1 flex flex-col min-w-0 justify-between">
          {/* Header Superior Padronizado (Título AUTOCET + Sino de Notificações + Usuário Autenticado) */}
          <header className="bg-white border-b border-gray-200/80 px-5 sm:px-8 py-4 flex items-center justify-between gap-4 sticky top-0 z-30">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-xl border border-gray-200 text-[#26352E] hover:bg-gray-50"
                aria-label="Abrir menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div>
                <h1 className="text-lg sm:text-xl font-extrabold text-[#086B43] tracking-tight leading-none">
                  AUTOCET
                </h1>
                <p className="text-xs text-gray-500 mt-0.5">
                  Sistema de Automação UNI-CET
                </p>
              </div>
            </div>

            {/* Direita do Header: Notificações + Usuário Autenticado (Equipe de TI v) */}
            <div className="flex items-center gap-3 relative">
              {/* Botão de Notificações */}
              <div className="relative">
                <button
                  onClick={() => {
                    setNotificationsOpen((prev) => !prev);
                    setUserDropdownOpen(false);
                  }}
                  className="p-2 rounded-xl hover:bg-[#F5F7F6] text-[#26352E] relative transition-colors"
                  title="Notificações do sistema"
                >
                  <Bell className="w-5 h-5" />
                  {metrics.offlineCount > 0 ? (
                    <span className="w-2.5 h-2.5 rounded-full bg-red-600 absolute top-1.5 right-1.5 ring-2 ring-white" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-[#16834F] absolute top-1.5 right-1.5 ring-2 ring-white" />
                  )}
                </button>

                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-200 p-4 z-40">
                    <div className="flex items-center justify-between pb-2.5 border-b border-gray-100">
                      <span className="text-xs font-bold text-[#26352E]">
                        Notificações de Automação
                      </span>
                      <button
                        onClick={() => setNotificationsOpen(false)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="mt-3 space-y-2.5 max-h-60 overflow-y-auto text-xs">
                      {metrics.offlineCount > 0 ? (
                        rooms
                          .filter((r) => !r.online)
                          .map((r) => (
                            <div
                              key={r.id}
                              onClick={() => {
                                openRoomControl(r);
                                setNotificationsOpen(false);
                              }}
                              className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-800 cursor-pointer hover:bg-red-100/70"
                            >
                              <p className="font-bold">
                                Alerta: {r.name} Offline
                              </p>
                              <p className="text-[11px] text-red-700 mt-0.5">
                                {r.floor} — Clique para inspecionar controlador.
                              </p>
                            </div>
                          ))
                      ) : (
                        <div className="p-3 rounded-xl bg-[#E9F5EC]/70 text-[#086B43] flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>
                            Todos os 20 ambientes estão online e operando normalmente.
                          </span>
                        </div>
                      )}
                      <div className="p-2.5 rounded-xl bg-[#F5F7F6] text-gray-600">
                        <p className="font-semibold text-[#26352E]">
                          Última ação registrada
                        </p>
                        <p className="text-[11px] mt-0.5">
                          {logs[0]?.room}: {logs[0]?.equipment} ({logs[0]?.action})
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Perfil do Usuário Autenticado */}
              <div className="relative">
                <button
                  onClick={() => {
                    setUserDropdownOpen((prev) => !prev);
                    setNotificationsOpen(false);
                  }}
                  className="flex items-center gap-2.5 py-1.5 px-2.5 rounded-xl hover:bg-[#F5F7F6] transition-colors"
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: userProfile.avatarColor }}
                  >
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#26352E]">
                    {userProfile.name}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 z-40 text-xs">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="font-bold text-[#26352E]">
                        {userProfile.name}
                      </p>
                      <p className="text-gray-500 truncate">
                        {userProfile.email}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setCurrentScreen('profile');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full px-4 py-2.5 text-left hover:bg-[#F5F7F6] flex items-center gap-2.5 text-[#26352E] font-medium"
                    >
                      <User className="w-4 h-4 text-[#086B43]" />
                      Meu perfil
                    </button>
                    <button
                      onClick={() => {
                        setCurrentScreen('history');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full px-4 py-2.5 text-left hover:bg-[#F5F7F6] flex items-center gap-2.5 text-[#26352E] font-medium"
                    >
                      <History className="w-4 h-4 text-[#086B43]" />
                      Histórico do sistema
                    </button>
                    <div className="my-1 border-t border-gray-100" />
                    <button
                      onClick={requestLogout}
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

          {/* Conteúdo Dinâmico da Tela Atual */}
          <main className="flex-1 px-5 sm:px-8 py-6 max-w-6xl w-full mx-auto">
            {currentScreen === 'dashboard' && renderDashboardScreen()}
            {currentScreen === 'profile' && renderProfileScreen()}
            {currentScreen === 'floors' && renderFloorsAndRoomsScreen()}
            {currentScreen === 'room-control' && renderRoomControlScreen()}
            {currentScreen === 'history' && renderHistoryScreen()}
          </main>

          {/* Onda Institucional Decorativa no Rodapé + Assinatura Institucional da Imagem */}
          <div className="mt-4">
            <BottomWaveDecoration />
            <footer className="bg-white border-t border-gray-200/80 px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src="data:image/png;base64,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"
                  alt="UNI-CET Faculdade"
                  className="h-9 w-auto object-contain mix-blend-multiply"
                />
                <div className="h-7 w-px bg-gray-300 hidden sm:block" />
                <div>
                  <span className="text-sm font-extrabold text-[#086B43] tracking-tight">
                    AUTOCET
                  </span>
                  <p className="text-[11px] text-gray-500">
                    Sistema de Automação UNI-CET
                  </p>
                </div>
              </div>
              <p className="text-xs font-medium text-[#26352E]/80">
                Tecnologia a serviço da nossa instituição.
              </p>
            </footer>
          </div>
        </div>
      </div>

      {/* MODAL DE CONFIRMAÇÃO (Logout ou Abertura Remota de Porta) */}
      {confirmModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100">
            <h3 className="text-lg font-bold text-[#26352E]">
              {confirmModal.title}
            </h3>
            <p className="text-xs text-gray-600 mt-2 leading-relaxed">
              {confirmModal.description}
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                onClick={() => setConfirmModal(null)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                onClick={confirmModal.onConfirm}
                className={`px-4 py-2 rounded-xl text-xs font-semibold text-white shadow-sm ${
                  confirmModal.danger
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-[#086B43] hover:bg-[#16834F]'
                }`}
              >
                {confirmModal.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE ALTERAÇÃO DE SENHA (Tela 3 - Meu Perfil) */}
      {passwordModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#26352E]">
                Alterar senha de acesso
              </h3>
              <button
                onClick={() => setPasswordModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!pwdForm.current || !pwdForm.next) {
                  showToast('Preencha a senha atual e a nova senha.', 'error');
                  return;
                }
                if (pwdForm.next !== pwdForm.confirm) {
                  showToast('A confirmação da nova senha não confere.', 'error');
                  return;
                }
                setPasswordModalOpen(false);
                setPwdForm({ current: '', next: '', confirm: '' });
                showToast('Senha institucional atualizada com sucesso!', 'success');
              }}
              className="space-y-3.5 text-xs"
            >
              <div>
                <label className="block font-semibold text-[#26352E] mb-1">
                  Senha atual
                </label>
                <input
                  type="password"
                  value={pwdForm.current}
                  onChange={(e) =>
                    setPwdForm((p) => ({ ...p, current: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#26352E] mb-1">
                  Nova senha
                </label>
                <input
                  type="password"
                  value={pwdForm.next}
                  onChange={(e) =>
                    setPwdForm((p) => ({ ...p, next: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#26352E] mb-1">
                  Confirmar nova senha
                </label>
                <input
                  type="password"
                  value={pwdForm.confirm}
                  onChange={(e) =>
                    setPwdForm((p) => ({ ...p, confirm: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-[#F5F7F6]"
                />
              </div>
              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPasswordModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 font-semibold text-gray-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#086B43] hover:bg-[#16834F] text-white font-semibold"
                >
                  Salvar nova senha
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DE ARQUITETURA DO PROJETO & MELHORIAS UI/UX (Requisito 7) */}
      {architectureModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-gray-100 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div>
                <h3 className="text-lg font-bold text-[#086B43]">
                  Arquitetura AUTOCET & Diretrizes UI/UX
                </h3>
                <p className="text-xs text-gray-500">
                  Documentação técnica para integração com controladores IoT e API REST/MQTT
                </p>
              </div>
              <button
                onClick={() => setArchitectureModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs text-[#26352E]">
              <div className="p-3.5 rounded-xl bg-[#F5F7F6] border border-gray-200">
                <p className="font-bold text-[#086B43] mb-1.5">
                  1. Estrutura Modular para Produção (React + Tailwind + Lucide)
                </p>
                <pre className="text-[11px] text-gray-700 font-mono overflow-x-auto leading-relaxed">
{`src/
 ├── assets/          # Logotipos institucionais UNI-CET e foto do campus
 ├── components/      # Sidebar, Header, RoomTypeIcon, BottomWave, Modals
 ├── context/         # AutomationContext (Estado global IoT + Auditoria)
 ├── services/        # iotApiService.ts (Adapter REST / WebSocket / MQTT)
 ├── pages/           # Login, Dashboard, Profile, FloorsRooms, RoomControl, History
 └── types/           # Contratos TypeScript de Ambientes, Dispositivos e Logs`}
                </pre>
              </div>

              <div className="p-3.5 rounded-xl bg-[#E9F5EC]/60 border border-[#A6D9A1]">
                <p className="font-bold text-[#086B43] mb-1.5">
                  2. Melhorias de UI/UX Implementadas (Sem descaracterizar a referência)
                </p>
                <ul className="list-disc pl-4 space-y-1 text-gray-700">
                  <li>
                    <strong>Sincronização em Tempo Real entre as 6 Telas:</strong> Qualquer ação executada na Tela 5 (ligar luz, abrir porta, ajustar temperatura) recalcula imediatamente os indicadores do Dashboard (Tela 2) e insere um registro auditável na Tela 6 (Histórico).
                  </li>
                  <li>
                    <strong>Confirmação de Segurança em Comandos Críticos:</strong> Destravar uma porta remotamente ou encerrar a sessão solicita confirmação explícita para evitar cliques acidentais da equipe de TI.
                  </li>
                  <li>
                    <strong>Simulador de Falha/Offline:</strong> Na Tela 5 é possível simular a perda de conexão de um ambiente para validar os alertas vermelhos, bloqueio de comandos e notificações no topo.
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setArchitectureModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#086B43] text-white text-xs font-semibold"
              >
                Fechar documentação
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST DE FEEDBACK VISUAL DAS OPERAÇÕES */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 max-w-sm px-4 py-3 rounded-xl shadow-xl border flex items-center gap-3 text-xs font-semibold transition-all ${
            toast.type === 'error'
              ? 'bg-red-700 text-white border-red-500'
              : toast.type === 'warning'
              ? 'bg-amber-600 text-white border-amber-400'
              : 'bg-[#26352E] text-white border-white/10'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertTriangle className="w-4 h-4 text-red-200 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#A6D9A1] shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}