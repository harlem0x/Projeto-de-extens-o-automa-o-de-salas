# AUTOCET — Sistema de Automação UNI-CET

**Documentação Oficial de UI/UX, Design System, Arquitetura Front-end e Guia de Instalação**

* **Sistema:** AUTOCET — Sistema de Automação UNI-CET
* **Instituição:** UNI-CET Faculdade
* **Slogan:** *Tecnologia a serviço da nossa instituição.*
* **Público-Alvo:** Equipe de Tecnologia da Informação (TI) e Operações de Infraestrutura da UNI-CET
* **Stack Front-end:** React + Vite + Tailwind CSS + Lucide React

## 1. Visão Geral do Design e Produto

O **AUTOCET** foi projetado sob os princípios de **Design de Sistemas Críticos e IoT (Internet das Coisas)**, priorizando clareza operacional, baixa carga cognitiva, prevenção de erros e resposta visual imediata para a equipe de TI da Faculdade UNI-CET.

A interface traduz o monitoramento e o acionamento físico dos ambientes acadêmicos (iluminação, fechaduras eletromagnéticas de portas e aparelhos de ar-condicionado) em uma experiência digital segura, padronizada e responsiva. O sistema permite o gerenciamento centralizado tanto a partir de estações desktop na sala de TI quanto em dispositivos móveis (tablets e smartphones) durante vistorias presenciais nos quatro pavimentos do campus (*Subsolo*, *1º Andar*, *2º Andar* e *3º Andar*).

## 2. Tecnologias Necessárias e Pré-requisitos

Para executar e desenvolver o projeto localmente, a máquina deve possuir as seguintes ferramentas instaladas:

| Tecnologia / Ferramenta | Versão Recomendada | Função no Projeto |
| :--- | :--- | :--- |
| **Node.js** | `v18.x LTS` ou `v20.x LTS` | Ambiente de execução JavaScript e gerenciador de pacotes (`npm`) |
| **Vite** | `v5.x` ou superior | Empacotador (*bundler*) e servidor de desenvolvimento ultrarrápido |
| **React** | `v18.x` ou `v19.x` | Biblioteca principal para construção da interface reativa e estados IoT |
| **Tailwind CSS** | `v3.4.x` | Framework CSS utilitário para estilização fiel ao Design System UNI-CET |
| **Lucide React** | `v0.460+` | Biblioteca de ícones vetoriais padronizados para automação e ambientes |
| **VS Code** | Última versão | Editor de código recomendado (com extensão *Tailwind CSS IntelliSense*) |
| **Git** | Última versão | Controle de versão para clonar e atualizar o repositório |

## 3. Passo a Passo: Como Iniciar e Rodar o Projeto

Abaixo estão os dois cenários de execução: **para quem está baixando o projeto pronto do GitHub** e **para quem está configurando o projeto do zero no VS Code**.

### 3.1. Para rodar o projeto em outra máquina (Clonando do GitHub ou Pasta `.zip`)

Qualquer desenvolvedor ou avaliador pode rodar o sistema em menos de 2 minutos seguindo estes 4 passos no terminal:

1. **Clonar o repositório (ou extrair o `.zip`) e entrar na pasta do projeto:**

   ```bash
   git clone https://github.com/SEU-USUARIO/autocet-unicet.git
   cd autocet-unicet
   ```

   *(Se estiver no Windows PowerShell e o caminho tiver espaços, use aspas, ex.: `cd "C:\Users\SeuUsuario\autocet-unicet"`).*

2. **Instalar todas as dependências listadas no `package.json`:**

   ```bash
   npm install
   ```

3. **Iniciar o servidor local de desenvolvimento:**

   ```bash
   npm run dev
   ```

4. **Acessar no navegador:**

   * Com o terminal aberto (sem pressionar `Ctrl + C`), segure a tecla `Ctrl` e clique no link exibido:

     ```text
     http://localhost:5173/
     ```

5. **Gerar build de produção (Opcional — para deploy em servidor da faculdade):**

   ```bash
   npm run build
   ```

### 3.2. Como configurar o ambiente do zero no VS Code

Caso precise recriar a estrutura base do projeto do zero em uma nova máquina:

1. **Criar o projeto React com Vite e instalar os pacotes:**

   ```bash
   npm create vite@latest autocet-unicet -- --template react
   cd autocet-unicet
   npm install
   npm install lucide-react
   npm install -D tailwindcss@3 postcss autoprefixer
   npx tailwindcss init -p
   ```

2. **Configurar o arquivo `tailwind.config.js` na raiz do projeto:**

   ```javascript
   /** @type {import('tailwindcss').Config} */
   export default {
     content: [
       "./index.html",
       "./src/**/*.{js,ts,jsx,tsx}",
     ],
     theme: {
       extend: {},
     },
     plugins: [],
   }
   ```

3. **Substituir o conteúdo do arquivo `src/index.css` pelas diretivas do Tailwind:**

   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

4. **Colar o código da aplicação no arquivo `src/App.jsx`, salvar (`Ctrl + S`) e iniciar com `npm run dev`.**

## 4. Identidade Visual e Design Tokens

A interface preserva rigorosamente a identidade institucional da **UNI-CET Faculdade**, utilizando a paleta oficial de verdes institucionais combinada a superfícies neutras de alto contraste (conformidade WCAG AA/AAA) para leitura rápida de status operacionais.

### 4.1. Paleta de Cores Institucionais e Semânticas

| Token / Função | Nome da Cor | Hexadecimal | Aplicação na Interface |
| :--- | :--- | :--- | :--- |
| `--color-primary` | Verde Escuro UNI-CET | `#086B43` | Menu lateral fixo, botões primários de ação, títulos institucionais e ícones ativos |
| `--color-secondary` | Verde Institucional | `#16834F` | Estados de *hover*, item selecionado no menu lateral e indicadores *Online* |
| `--color-accent` | Verde Claro | `#A6D9A1` | Ondas institucionais decorativas no rodapé/login, *badges* suaves e realces |
| `--color-surface-tint` | Verde Pastel Institucional | `#E9F5EC` | Fundo de contêineres de ícones, *pills* de status positivo e andar selecionado |
| `--color-bg-primary` | Branco Puro | `#FFFFFF` | Cards de equipamentos, tabelas de histórico, cabeçalho superior e modais |
| `--color-bg-secondary` | Cinza Muito Claro | `#F5F7F6` | Plano de fundo geral das páginas internas e *inputs* de formulário |
| `--color-text-primary` | Cinza Escuro | `#26352E` | Títulos de seções, rótulos de controles, métricas e dados de tabelas |
| `--color-status-success` | Verde Semântico | `#16834F` | Equipamento ligado, porta fechada em segurança, ambiente *Online* e ação com *Sucesso* |
| `--color-status-warning` | Amarelo Âmbar | `#D97706` | Porta aberta em uso ou alerta operacional preventivo |
| `--color-status-danger` | Vermelho Semântico | `#DC2626` | Controlador *Offline*, falha de comunicação IoT e confirmação de saída |

### 4.2. Tipografia e Hierarquia Visual

* **Família Tipográfica:** `Inter` e `Poppins` (Sans-serif modernas com excelente legibilidade em telas desktop e mobile).
* **Escala Tipográfica:**
  * **Cabeçalho Institucional (`AUTOCET`):** `20px–24px`, peso `800 (ExtraBold)`, cor `#086B43`.
  * **Títulos de Página (`Selecione o andar`, `Histórico`, `Meu perfil`):** `20px–24px`, peso `700 (Bold)`, cor `#26352E`.
  * **Títulos de Cards (`Iluminação`, `Porta`, `Ar-condicionado`):** `16px–18px`, peso `700 (Bold)`, cor `#26352E`.
  * **Subtítulos e Textos Auxiliares:** `12px–14px`, peso `400/500`, cor `#6B7280`.
  * **Indicadores e Badges (`Online`, `Ligada`, `Fechada`, `22°C`):** `11px–12px`, peso `600 (SemiBold)`, acompanhados de indicador circular (*dot*) para acessibilidade de daltônicos.

### 4.3. Iconografia e Elementos Gráficos

* **Biblioteca de Ícones:** `lucide-react` com espessura de traço padronizada (`stroke-width: 2px`).
* **Mapeamento Semântico de Ícones:**
  * **Iluminação:** `Lightbulb`
  * **Portas:** `DoorClosed` (fechada/segura) e `DoorOpen` (aberta)
  * **Ar-condicionado:** `Snowflake` com controles `Minus` (`-`) e `Plus` (`+`)
  * **Andares / Pavimentos:** `Layers`
  * **Categorias de Ambiente:** Ícone numérico `01` emoldurado para Laboratórios, `DoorClosed` para Salas de Aula, `Package` para Depósito e `Users` para Salas de Reunião/Auditório.
* **Assinatura Visual Institucional:** Ondas vetoriais em dois tons de verde (`#A6D9A1` e `#16834F`) posicionadas no canto superior esquerdo da tela de Login e na base das telas administrativas.

## 5. Especificação Funcional e Visual das 6 Telas

O sistema foi estruturado nas seis telas obrigatórias definidas no projeto visual da UNI-CET:

### 5.1. Tela 1 — Login (Autenticação Institucional)

* **Estrutura Visual:** Layout dividido em duas colunas (*Split-Screen*).
* **Coluna Esquerda (Identidade Institucional):** Apresenta o logotipo oficial vertical da **UNI-CET Faculdade**, o título **AUTOCET**, a descrição *Sistema de Automação UNI-CET*, o slogan *"Tecnologia a serviço da nossa instituição."* e a fotografia institucional da fachada do campus.
* **Coluna Direita (Formulário de Acesso):** Card branco elevado contendo título *"Acesse o sistema"*, subtítulo *"Faça login para continuar"*, campo de usuário com ícone, campo de senha com botão de visualizar/ocultar (`Eye` / `EyeOff`), botão primário **Entrar** (`#086B43`), mensagens de validação de erro e rodapé informativo *"Acesso exclusivo para a equipe de TI."*

### 5.2. Tela 2 — Dashboard (Tela Principal)

* **Shell Administrativo:** Menu lateral verde escuro (`#086B43`) à esquerda com logotipo institucional, links para **Início**, **Controles**, **Meu perfil** e **Histórico**, além do botão **Sair** no rodapé. No topo, cabeçalho branco com identificação do sistema, sino de notificações com indicador ativo e menu do usuário autenticado (*Equipe de TI*).
* **Seleção de Andares:** Quatro cards interativos lado a lado (**Subsolo**, **1º Andar**, **2º Andar** e **3º Andar**) com ícone de camadas, subtítulo *"Salas e Laboratórios"* e contador de ambientes ativos.
* **Resumo Geral e Status do Sistema:**
  * **Card Iluminação:** Exibe a contagem em tempo real de lâmpadas ligadas e desligadas (ex.: `12 ligadas` / `8 desligadas`).
  * **Card Portas:** Exibe a contagem de portas fechadas e abertas (ex.: `18 fechadas` / `2 abertas`).
  * **Card Ar-condicionado:** Exibe a contagem de aparelhos climatizando e em standby (ex.: `15 ligados` / `5 desligados`).
  * **Card Status do Sistema:** Mostra o indicador global de conectividade (*"Todos os equipamentos online"* ou alerta de equipamentos *offline*), data e hora da última atualização e botão de sincronização imediata.

### 5.3. Tela 3 — Meu Perfil

* **Gerenciamento de Conta:** Apresenta o avatar institucional do técnico de TI com o botão **Alterar foto**, seguido pelos campos editáveis de **Nome** (`Equipe de TI`), **Email** (`ti@unicet.edu.br`) e **Cargo** (`Técnico de TI`).
* **Segurança e Sessão:** Botões em formato de lista interativa para **Alterar senha** (abre modal de validação de senha atual e nova senha) e **Sair do sistema** (abre confirmação de encerramento de sessão).

### 5.4. Tela 4 — Seleção de Andares e Ambientes

* **Seletor de Pavimentos:** Quatro cards horizontais no topo permitindo alternar entre **Subsolo**, **1º Andar**, **2º Andar** e **3º Andar**, destacando o andar ativo com fundo `#E9F5EC` e borda `#086B43`.
* **Busca e Filtros:** Barra de pesquisa instantânea (*"Busque por sala ou laboratório..."*) e filtro rápido de disponibilidade (*Todos*, *Online*, *Offline*).
* **Grid de Ambientes:** Lista em duas colunas apresentando os ambientes do pavimento selecionado (no Subsolo: *Sala 001*, *Sala 002*, *Laboratório 01*, *Laboratório 02*, *Laboratório 03*, *Sala 003*, *Depósito* e *Sala de Reunião*), com ícone específico do tipo de sala, resumo rápido de estado, *badge* **Online/Offline** e seta de navegação para a tela de controle.

### 5.5. Tela 5 — Controle do Ambiente

* **Cabeçalho Contextual:** Botão **< Voltar**, título composto pelo nome do ambiente e andar (ex.: **Laboratório 01 — Subsolo**), *badge* de status **Online/Offline** e botão para simular queda/retorno de conexão IoT.
* **Módulos de Atuação (3 Cards Principais):**
  1. **Iluminação:** Ícone de lâmpada, *badge* de estado atual (*Ligada* em verde ou *Desligada* em cinza) e botões **Desligar** e **Ligar**.
  2. **Porta:** Ícone de porta, *badge* de estado atual (*Fechada* ou *Aberta*) e botões **Abrir** (com modal de confirmação de segurança) e **Fechar**.
  3. **Ar-condicionado:** Ícone de floco de neve, *badge* interativo de estado (*Ligado* / *Desligado*) e seletor de temperatura com botões `-` e `+` e visor central (`22°C`).
* **Resumo Inferior (`Status atual`):** Três cards horizontais compactos abaixo dos controles consolidando o estado real de Iluminação, Porta e Ar-condicionado do ambiente.

### 5.6. Tela 6 — Histórico

* **Auditoria Completa:** Tabela estruturada com as colunas **Data e Hora**, **Usuário**, **Ambiente**, **Equipamento**, **Ação** e **Status** (*Sucesso* em verde ou *Falha* em vermelho).
* **Filtros Avançados:** Seletor de período no canto superior direito (*Últimos 7 dias*, *Últimos 30 dias*, *Todo o período*), barra de pesquisa por ambiente, filtro por equipamento (*Luz*, *Porta*, *Ar-condicionado*) e filtro por usuário responsável.
* **Paginação:** Controle numérico de páginas (`< 1 2 3 >`) na base da tabela com contador de registros exibidos.

## 6. Diretrizes de UI/UX e Melhorias Implementadas

| Melhoria de UI/UX | Descrição Técnica | Justificativa para a Equipe de TI |
| :--- | :--- | :--- |
| **Sincronização Reativa Global** | Qualquer comando executado na Tela 5 atualiza instantaneamente os contadores da Tela 2 e insere um novo log na Tela 6. | Elimina divergências de dados entre telas e oferece visão real do campus sem necessidade de *refresh* manual. |
| **Confirmação em Comandos Críticos** | Modal de confirmação antes de abrir portas remotamente ou encerrar a sessão do usuário. | Previne destravamentos acidentais de laboratórios e salas restritas (*Poka-Yoke*). |
| **Simulador de Estado Offline** | Permite alternar um ambiente entre *Online* e *Offline* na Tela 5 para testar falhas de rede. | Demonstra visualmente o bloqueio de comandos, os indicadores vermelhos e os alertas no sino de notificações. |
| **Feedback Multicamada** | Estados de carregamento (*spinner*), mudança de cor dos *badges* e notificações *Toast* a cada ação. | Garante que o operador saiba exatamente quando o comando está em trânsito e quando foi confirmado pelo controlador. |
| **Adaptação Mobile (Drawer & Cards)** | Menu lateral transforma-se em *Drawer* deslizante e a tabela de histórico converte-se em cards verticais em telas `< 768px`. | Permite que técnicos de TI operem o AUTOCET pelo celular diretamente nos corredores da faculdade. |

## 7. Justificativa da Tecnologia: Por que React?

1. **Arquitetura Orientada a Estados em Tempo Real:** Dashboards de automação predial lidam com dezenas de variáveis mutáveis (estado de lâmpadas, travas, temperaturas e conectividade). O modelo reativo do React garante que a interface seja sempre um reflexo fiel do estado atual dos dispositivos.
2. **Componentização e Manutenibilidade:** Elementos recorrentes como cards de equipamentos, *badges* de status, cabeçalhos e modais são isolados em componentes reutilizáveis, reduzindo duplicação de código e facilitando a evolução do sistema pela equipe de TI da UNI-CET.
3. **Performance com Virtual DOM:** Quando integrado a sensores reais via WebSockets ou MQTT, o React atualiza no DOM apenas o indicador específico que mudou (por exemplo, a temperatura de uma única sala), mantendo alta performance e baixo consumo de bateria em dispositivos móveis.
4. **Preparação para Integração IoT Real:** A separação entre estado de interface e serviços permite acoplar facilmente uma API REST (Node.js, Python/FastAPI) ou um broker MQTT (Mosquitto/ESP32) substituindo apenas a função de despacho de comandos.

## 8. Estrutura de Pastas do Projeto

```text
autocet-unicet/
├── public/
│   └── assets/
│       ├── unicet_logo_vert.png      # Logotipo vertical oficial UNI-CET
│       ├── unicet_logo_horiz.png     # Logotipo horizontal oficial UNI-CET
│       └── unicet_building.jpg       # Fotografia institucional do campus
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx           # Menu lateral fixo (Desktop) e Drawer (Mobile)
│   │   │   ├── Header.jsx            # Barra superior com notificações e perfil
│   │   │   └── BottomWave.jsx        # Ondas institucionais decorativas no rodapé
│   │   ├── ui/
│   │   │   ├── StatusBadge.jsx       # Indicadores semânticos (Online, Ligada, Fechada, Offline)
│   │   │   ├── RoomTypeIcon.jsx      # Ícones categorizados por tipo de ambiente
│   │   │   ├── ConfirmModal.jsx      # Modal de segurança para portas e logout
│   │   │   └── Toast.jsx             # Feedback flutuante de operações IoT
│   │   └── devices/
│   │       ├── LightCard.jsx         # Card de controle de iluminação
│   │       ├── DoorCard.jsx          # Card de controle de porta eletromagnética
│   │       └── AcCard.jsx            # Card de controle de climatização e temperatura
│   ├── context/
│   │   └── AutomationContext.jsx     # Estado global dos 20 ambientes, métricas e logs
│   ├── pages/
│   │   ├── Login.jsx                 # 1. Tela de Login
│   │   ├── Dashboard.jsx             # 2. Tela Principal (Andares e Resumo Geral)
│   │   ├── Profile.jsx               # 3. Tela Meu Perfil
│   │   ├── FloorsAndRooms.jsx        # 4. Tela de Seleção de Andares e Ambientes
│   │   ├── RoomControl.jsx           # 5. Tela de Controle do Ambiente
│   │   └── History.jsx               # 6. Tela de Histórico de Ações
│   ├── services/
│   │   └── iotApiService.js          # Camada de comunicação (Simulação / REST / MQTT)
│   ├── App.jsx                       # Orquestração de rotas e layout
│   ├── index.css                     # Diretivas do Tailwind CSS
│   └── main.jsx                      # Ponto de entrada da aplicação React
├── tailwind.config.js                # Configuração de cores e tokens da UNI-CET
├── postcss.config.js                 # Configuração do PostCSS e Autoprefixer
├── package.json                      # Dependências (react, tailwindcss, lucide-react)
└── README.md                         # Documentação técnica e guia de execução
```
