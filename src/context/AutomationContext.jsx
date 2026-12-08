import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import {
  INITIAL_LOGS,
  getCurrentTimestamp
} from '../services/iotApiService';

import { buildRoomCommandBatch } from '../services/roomCommands';
import { createRoom, loadRoomRegistry, saveRoomRegistry } from '../services/roomRegistry';

export const AutomationContext = createContext(null);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const STORAGE_USERS_KEY = 'autocet_registered_users';
const STORAGE_ACTIVE_USER_KEY = 'autocet_active_user_id';

const AVATAR_PALETTE = ['#086B43', '#16834F', '#0F5132', '#1B4332', '#2D6A4F'];

const getInitialsFromName = (name = '') => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'TI';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const DEFAULT_REGISTERED_USERS = [
  {
    id: 'ti-user-1',
    name: 'Equipe de TI',
    email: 'ti@unicet.edu.br',
    role: 'Técnico de TI',
    password: 'unicet2026',
    avatarColor: '#086B43',
    avatarInitials: 'TI',
    avatarUrl: ''
  },
  {
    id: 'ti-user-2',
    name: 'Carlos Mendes (TI)',
    email: 'carlos.ti@unicet.edu.br',
    role: 'Analista de Infraestrutura',
    password: 'unicet2026',
    avatarColor: '#16834F',
    avatarInitials: 'CM',
    avatarUrl: ''
  },
  {
    id: 'ti-user-3',
    name: 'Ana Beatriz (TI)',
    email: 'ana.ti@unicet.edu.br',
    role: 'Especialista IoT / TI',
    password: 'unicet2026',
    avatarColor: '#0F5132',
    avatarInitials: 'AB',
    avatarUrl: ''
  }
];

const loadInitialUsers = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_USERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((u, idx) => ({
          id: u.id || `ti-user-${idx + 1}`,
          name: u.name || 'Membro TI',
          email: String(u.email || '').trim().toLowerCase(),
          role: u.role || 'Técnico de TI',
          password: u.password || 'unicet2026',
          avatarColor: u.avatarColor || AVATAR_PALETTE[idx % AVATAR_PALETTE.length],
          avatarInitials: u.avatarInitials || getInitialsFromName(u.name),
          avatarUrl: u.avatarUrl || ''
        }));
      }
    }
  } catch {
    // Fallback para usuários padrão caso o localStorage esteja indisponível/corrompido
  }

  try {
    window.localStorage.setItem(
      STORAGE_USERS_KEY,
      JSON.stringify(DEFAULT_REGISTERED_USERS)
    );
  } catch {
    // Ignora erro de escrita se armazenamento estiver bloqueado
  }

  return DEFAULT_REGISTERED_USERS;
};

const toPublicProfile = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  avatarColor: user.avatarColor || '#086B43',
  avatarInitials: user.avatarInitials || getInitialsFromName(user.name),
  avatarUrl: user.avatarUrl || ''
});

export function AutomationProvider({ children }) {
  // Navegação principal: 'login' | 'dashboard' | 'floors' | 'room-control' | 'history' | 'profile' | 'rooms'
  const [currentScreen, setCurrentScreen] = useState('login');
  const [selectedFloor, setSelectedFloor] = useState('Subsolo');
  const [selectedRoomId, setSelectedRoomId] = useState('sub-lab-01');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Usuários autorizados da Equipe de TI (persistidos em localStorage)
  const [registeredUsers, setRegisteredUsers] = useState(loadInitialUsers);

  // Estado do Usuário Autenticado (Tela 3 - Meu Perfil)
  const [userProfile, setUserProfile] = useState(() => {
    const users = loadInitialUsers();
    try {
      const activeId = window.localStorage.getItem(STORAGE_ACTIVE_USER_KEY);
      if (activeId) {
        const found = users.find((u) => u.id === activeId);
        if (found) return toPublicProfile(found);
      }
    } catch {
      // Fallback para o primeiro usuário cadastrado
    }
    return toPublicProfile(users[0]);
  });

  // Estado dos Ambientes (IoT Simulation State)
  const [rooms, setRooms] = useState(() => loadRoomRegistry({ getItem: (key) => window.localStorage.getItem(key) }));
  const activeRooms = useMemo(() => rooms.filter((room) => room.active !== false), [rooms]);
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [lastSync, setLastSync] = useState('10/12/2026 às 14:35');
  const [loadingAction, setLoadingAction] = useState(null); // ex: 'light', 'door', 'ac', 'temp'

  // Estado de busca de ambientes (limpo ao abrir andar pelo Dashboard)
  const [roomSearchQuery, setRoomSearchQuery] = useState('');

  // Modais e Notificações globais
  const [toast, setToast] = useState(null);
  const [confirmModal, setConfirmModal] = useState(null); // { title, description, confirmLabel, onConfirm, danger }
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [architectureModalOpen, setArchitectureModalOpen] = useState(false);

  // Helper para exibir feedback visual (Toast)
  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(timer);
  }, [toast]);

  // Persiste lista de usuários autorizados no localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_USERS_KEY,
        JSON.stringify(registeredUsers)
      );
    } catch {
      // Evita falha silenciosa caso a imagem exceda o limite do localStorage
    }
  }, [registeredUsers]);

  // Persiste ID do usuário ativo no localStorage
  useEffect(() => {
    if (!userProfile?.id) return;
    try {
      window.localStorage.setItem(STORAGE_ACTIVE_USER_KEY, userProfile.id);
    } catch {
      // Ignora erro de escrita
    }
  }, [userProfile?.id]);

  // Autenticação estrita na Equipe de TI (BUG-01)
  const authenticateUser = (rawEmail, rawPassword) => {
    const email = String(rawEmail || '').trim().toLowerCase();
    const password = String(rawPassword || '');

    if (!email || !password.trim()) {
      return {
        ok: false,
        error: 'Por favor, preencha o e-mail institucional e a senha.'
      };
    }

    if (!EMAIL_REGEX.test(email)) {
      return {
        ok: false,
        error: 'Informe um endereço de e-mail válido (ex.: nome@unicet.edu.br).'
      };
    }

    const foundUser = registeredUsers.find(
      (u) => u.email.trim().toLowerCase() === email
    );

    if (!foundUser) {
      return {
        ok: false,
        error:
          'Acesso negado: este e-mail não está cadastrado na Equipe de TI da UNI-CET.'
      };
    }

    if (foundUser.password !== password) {
      return {
        ok: false,
        error:
          'Senha incorreta. Tente novamente ou clique em "Esqueci a senha?" para redefini-la.'
      };
    }

    const profile = toPublicProfile(foundUser);
    setUserProfile(profile);
    return { ok: true, user: profile };
  };

  // Recuperação / redefinição de senha na Tela de Login (BUG-02)
  const resetUserPassword = (rawEmail, newPassword, confirmPassword) => {
    const email = String(rawEmail || '').trim().toLowerCase();
    const nextPwd = String(newPassword || '');
    const confirmPwd = String(confirmPassword || '');

    if (!email || !nextPwd.trim() || !confirmPwd.trim()) {
      return {
        ok: false,
        error: 'Preencha todos os campos obrigatórios para redefinir a senha.'
      };
    }

    if (!EMAIL_REGEX.test(email)) {
      return {
        ok: false,
        error: 'Informe um endereço de e-mail válido.'
      };
    }

    const foundUser = registeredUsers.find(
      (u) => u.email.trim().toLowerCase() === email
    );

    if (!foundUser) {
      return {
        ok: false,
        error:
          'E-mail não encontrado: este endereço não está cadastrado na Equipe de TI da UNI-CET.'
      };
    }

    if (nextPwd.trim().length < 6) {
      return {
        ok: false,
        error: 'A nova senha deve conter no mínimo 6 caracteres.'
      };
    }

    if (nextPwd !== confirmPwd) {
      return {
        ok: false,
        error: 'A confirmação da nova senha não confere.'
      };
    }

    setRegisteredUsers((prev) =>
      prev.map((u) =>
        u.id === foundUser.id ? { ...u, password: nextPwd } : u
      )
    );

    return { ok: true, email };
  };

  // Alteração de senha pelo usuário logado (Tela 3 - Meu Perfil)
  const changeCurrentUserPassword = (currentPassword, newPassword, confirmPassword) => {
    const currentPwd = String(currentPassword || '');
    const nextPwd = String(newPassword || '');
    const confirmPwd = String(confirmPassword || '');

    if (!currentPwd.trim() || !nextPwd.trim() || !confirmPwd.trim()) {
      return {
        ok: false,
        error: 'Preencha a senha atual, a nova senha e a confirmação.'
      };
    }

    const activeUser = registeredUsers.find((u) => u.id === userProfile.id);
    if (!activeUser || activeUser.password !== currentPwd) {
      return {
        ok: false,
        error: 'A senha atual informada está incorreta.'
      };
    }

    if (nextPwd.trim().length < 6) {
      return {
        ok: false,
        error: 'A nova senha deve conter no mínimo 6 caracteres.'
      };
    }

    if (nextPwd !== confirmPwd) {
      return {
        ok: false,
        error: 'A confirmação da nova senha não confere.'
      };
    }

    setRegisteredUsers((prev) =>
      prev.map((u) =>
        u.id === activeUser.id ? { ...u, password: nextPwd } : u
      )
    );

    return { ok: true };
  };

  // Cadastro de novo membro autorizado pela TI (BUG-03)
  const registerTiMember = ({ name, email, role, password }) => {
    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanRole = String(role || '').trim();
    const cleanPassword = String(password || '');

    if (!cleanName || !cleanEmail || !cleanRole || !cleanPassword.trim()) {
      return {
        ok: false,
        error: 'Todos os campos são obrigatórios para cadastrar o membro de TI.'
      };
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      return {
        ok: false,
        error: 'Informe um endereço de e-mail válido para o novo membro.'
      };
    }

    const duplicate = registeredUsers.some(
      (u) => u.email.trim().toLowerCase() === cleanEmail
    );
    if (duplicate) {
      return {
        ok: false,
        error: 'Já existe um membro da Equipe de TI cadastrado com este e-mail.'
      };
    }

    if (cleanPassword.trim().length < 6) {
      return {
        ok: false,
        error: 'A senha inicial deve conter no mínimo 6 caracteres.'
      };
    }

    const newMember = {
      id: `ti-user-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      role: cleanRole,
      password: cleanPassword,
      avatarColor: AVATAR_PALETTE[registeredUsers.length % AVATAR_PALETTE.length],
      avatarInitials: getInitialsFromName(cleanName),
      avatarUrl: ''
    };

    setRegisteredUsers((prev) => [...prev, newMember]);
    return { ok: true, user: newMember };
  };

  // Revogar acesso de membro da Equipe de TI (BUG-03)
  const revokeTiMember = (memberId) => {
    if (memberId === userProfile.id) {
      return {
        ok: false,
        error: 'Não é possível revogar o acesso do usuário atualmente autenticado.'
      };
    }

    const target = registeredUsers.find((u) => u.id === memberId);
    if (!target) {
      return { ok: false, error: 'Membro não encontrado.' };
    }

    setRegisteredUsers((prev) => prev.filter((u) => u.id !== memberId));
    return { ok: true, removedUser: target };
  };

  // Atualiza dados cadastrais do perfil ativo e persiste em registeredUsers (BUG-04)
  const updateCurrentUserProfile = ({ name, email, role }) => {
    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanRole = String(role || '').trim();

    if (!cleanName || !cleanEmail || !cleanRole) {
      return {
        ok: false,
        error: 'Nome, e-mail e cargo não podem ficar vazios.'
      };
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      return {
        ok: false,
        error: 'Informe um endereço de e-mail válido.'
      };
    }

    const duplicate = registeredUsers.some(
      (u) =>
        u.id !== userProfile.id &&
        u.email.trim().toLowerCase() === cleanEmail
    );
    if (duplicate) {
      return {
        ok: false,
        error: 'Este e-mail já está em uso por outro membro da Equipe de TI.'
      };
    }

    const initials = getInitialsFromName(cleanName);

    setUserProfile((prev) => ({
      ...prev,
      name: cleanName,
      email: cleanEmail,
      role: cleanRole,
      avatarInitials: initials
    }));

    setRegisteredUsers((prev) =>
      prev.map((u) =>
        u.id === userProfile.id
          ? {
              ...u,
              name: cleanName,
              email: cleanEmail,
              role: cleanRole,
              avatarInitials: initials
            }
          : u
      )
    );

    return { ok: true };
  };

  // Atualiza ou remove foto do perfil ativo e persiste em registeredUsers (BUG-04)
  const updateCurrentUserPhoto = (avatarUrl) => {
    setUserProfile((prev) => ({
      ...prev,
      avatarUrl: avatarUrl || ''
    }));

    setRegisteredUsers((prev) =>
      prev.map((u) =>
        u.id === userProfile.id ? { ...u, avatarUrl: avatarUrl || '' } : u
      )
    );
  };

  // Ambiente selecionado atualmente na Tela 5
  const selectedRoom = useMemo(
    () => activeRooms.find((r) => r.id === selectedRoomId),
    [activeRooms, selectedRoomId]
  );

  // Indicadores calculados em tempo real para o Dashboard (Tela 2)
  const metrics = useMemo(() => {
    const total = activeRooms.length;
    const onlineCount = activeRooms.filter((r) => r.online).length;
    const offlineCount = total - onlineCount;
    const lightsOn = activeRooms.filter((r) => r.light).length;
    const lightsOff = total - lightsOn;
    const doorsClosed = activeRooms.filter((r) => !r.doorOpen).length;
    const doorsOpen = total - doorsClosed;
    const acOn = activeRooms.filter((r) => r.acOn).length;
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
  }, [activeRooms]);

  // Registra ação no Histórico e atualiza timestamp do sistema
  const registerAuditLog = (room, equipment, action, status = 'Sucesso') => {
    const timeStr = getCurrentTimestamp();
    const newEntry = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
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

  // Executa comando simulado IoT com feedback de carregamento e bloqueio real quando Offline
  const executeRoomCommand = (roomId, commandType, nextValue, customLabel) => {
    const targetRoom = rooms.find((r) => r.id === roomId);
    if (!targetRoom || targetRoom.active === false) {
      showToast('A sala está desativada ou não está disponível para controle.', 'error');
      return;
    }

    if (!targetRoom.online && commandType !== 'toggleOnline') {
      showToast(
        `Falha de comunicação: ${targetRoom.name} está Offline no momento.`,
        'error'
      );
      registerAuditLog(
        targetRoom,
        customLabel?.equip || 'Dispositivo',
        customLabel?.action || 'Comando remoto',
        'Falha'
      );
      return;
    }

    if (loadingAction) return;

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

  // Comandos da tabela: uma atualização compartilhada para todas as salas filtradas.
  const executeRoomCommands = (roomIds, command, enabled) => {
    if (loadingAction) {
      showToast('Aguarde a operação em andamento e tente novamente.', 'info');
      return;
    }
    const batch = buildRoomCommandBatch(rooms, roomIds, command, enabled);
    if (batch.entries.length) {
      const timestamp = getCurrentTimestamp();
      const batchId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      setRooms(batch.rooms);
      setLogs((prev) => [
        ...batch.entries.map((entry, index) => ({
          ...entry, id: `log-${batchId}-${index}`, timestamp, period: '7d', user: userProfile.name
        })),
        ...prev
      ]);
      setLastSync(timestamp.replace(' - ', ' às '));
    }
    if (batch.offlineCount) {
      showToast(`${batch.changedCount} dispositivo(s) atualizado(s). ${batch.offlineCount} ambiente(s) offline: comandos não executados.`, 'warning');
    } else {
      showToast(batch.changedCount
        ? `${batch.changedCount} dispositivo(s) ${enabled ? 'ativado(s)' : 'desativado(s)'}.`
        : 'Os dispositivos selecionados já estão no estado solicitado.', 'success');
    }
  };

  const persistRoomRegistry = (nextRooms) => {
    try {
      saveRoomRegistry(window.localStorage, nextRooms);
      setRooms(nextRooms);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Não foi possível salvar as salas neste navegador. Verifique o armazenamento disponível e tente novamente.' };
    }
  };

  const registerRoom = (input) => {
    const result = createRoom(rooms, input, `room-${globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`}`);
    if (!result.ok) return result;
    const saved = persistRoomRegistry([...rooms, result.room]);
    if (!saved.ok) return saved;
    registerAuditLog(result.room, 'Ambiente', 'Cadastrar sala');
    showToast(`${result.room.name} cadastrada com sucesso.`, 'success');
    return result;
  };

  const setRoomActive = (roomId, active) => {
    if (loadingAction) return { ok: false, error: 'Aguarde o comando em andamento antes de alterar a sala.' };
    const room = rooms.find((item) => item.id === roomId);
    if (!room) return { ok: false, error: 'Sala não encontrada.' };
    if ((room.active !== false) === active) return { ok: true };
    const saved = persistRoomRegistry(rooms.map((item) => item.id === roomId ? { ...item, active } : item));
    if (!saved.ok) return saved;
    registerAuditLog(room, 'Ambiente', active ? 'Ativar sala' : 'Desativar sala');
    showToast(`${room.name} ${active ? 'ativada' : 'desativada'}.`, 'success');
    return { ok: true };
  };

  // Solicitação de Logout com confirmação
  const requestLogout = () => {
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
    if (!room || room.active === false) return;
    setSelectedRoomId(room.id);
    setSelectedFloor(room.floor);
    setCurrentScreen('room-control');
  };

  const value = {
    currentScreen,
    setCurrentScreen,
    selectedFloor,
    setSelectedFloor,
    selectedRoomId,
    setSelectedRoomId,
    selectedRoom,
    mobileMenuOpen,
    setMobileMenuOpen,
    rooms: activeRooms,
    allRooms: rooms,
    registerRoom,
    setRoomActive,
    setRooms,
    logs,
    setLogs,
    lastSync,
    setLastSync,
    loadingAction,
    setLoadingAction,
    roomSearchQuery,
    setRoomSearchQuery,
    registeredUsers,
    userProfile,
    setUserProfile,
    metrics,
    toast,
    setToast,
    confirmModal,
    setConfirmModal,
    passwordModalOpen,
    setPasswordModalOpen,
    architectureModalOpen,
    setArchitectureModalOpen,
    authenticateUser,
    resetUserPassword,
    changeCurrentUserPassword,
    registerTiMember,
    revokeTiMember,
    updateCurrentUserProfile,
    updateCurrentUserPhoto,
    showToast,
    registerAuditLog,
    executeRoomCommand,
    executeRoomCommands,
    requestLogout,
    openFloorEnvironments,
    openRoomControl
  };

  return (
    <AutomationContext.Provider value={value}>
      {children}
    </AutomationContext.Provider>
  );
}

export function useAutomation() {
  const context = useContext(AutomationContext);
  if (!context) {
    throw new Error('useAutomation deve ser utilizado dentro de um AutomationProvider.');
  }
  return context;
}
