// ============================================================================
// SERVIÇO DE SIMULAÇÃO & DADOS INICIAIS IoT (AUTOCET — UNI-CET)
// ============================================================================
// Resumo geral inicial:
// - Iluminação: 12 ligadas, 8 desligadas (Total: 20 ambientes)
// - Portas: 18 fechadas, 2 abertas (Total: 20 ambientes)
// - Ar-condicionado: 15 ligados, 5 desligados (Total: 20 ambientes)
// - Status do sistema: Todos os equipamentos online | Última atualização: 10/12/2026 às 14:35

export const FLOORS = ['Subsolo', '1º Andar', '2º Andar', '3º Andar'];

export const INITIAL_ROOMS = [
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
export const INITIAL_LOGS = [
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

// Formata data/hora atual para novos logs
export const getCurrentTimestamp = () => {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `10/12/2026 - ${pad(now.getHours())}:${pad(now.getMinutes())}`;
};
