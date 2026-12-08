# AUTOCET — Sistema de Automação UNI-CET

**Documentação Oficial de UI/UX, Design System, Arquitetura Front-end e Guia de Execução**

* **Sistema:** AUTOCET — Sistema de Automação UNI-CET
* **Instituição:** UNI-CET Centro Universitário
* **Público-Alvo:** Equipe de Tecnologia da Informação (TI) e Operações de Infraestrutura da UNI-CET
* **Stack Front-end:** React 19 + Vite 8 + Tailwind CSS 3 + Lucide React

---

## 1. Visão Geral do Produto

O **AUTOCET** foi projetado sob os princípios de **Design de Sistemas Críticos e IoT (Internet das Coisas)**, priorizando clareza operacional, baixa carga cognitiva, prevenção de erros e resposta visual imediata para a equipe de TI do **UNI-CET Centro Universitário**.

A interface traduz o monitoramento e o acionamento dos ambientes acadêmicos (iluminação, fechaduras eletromagnéticas de portas e aparelhos de ar-condicionado) em uma experiência web segura, padronizada e responsiva. O sistema permite o gerenciamento centralizado tanto em estações desktop quanto em dispositivos móveis durante vistorias presenciais nos quatro pavimentos do campus (**Subsolo**, **1º Andar**, **2º Andar** e **3º Andar**), com sincronização reativa entre todas as telas e histórico auditável.

---

## 2. Como Rodar o Programa em Qualquer Máquina (Passo a Passo)

Este guia foi escrito para funcionar de primeira em qualquer computador (Windows, macOS ou Linux), mesmo para quem nunca configurou um projeto React antes.

### 2.1. Pré-requisitos

Antes de começar, instale apenas estes programas gratuitos:

1. **Node.js (versão LTS — recomendado v20 ou superior)**
   * Download oficial: https://nodejs.org/
   * Durante a instalação, clique em **Next / Avançar** mantendo todas as opções padrão.
2. **Visual Studio Code (VS Code)**
   * Download oficial: https://code.visualstudio.com/
3. **Git** *(opcional — necessário apenas se for clonar o repositório via terminal)*
   * Download oficial: https://git-scm.com/

> **Dica:** Se você instalou o Node.js agora, feche e abra o VS Code novamente para que o terminal reconheça o comando `npm`.

### 2.2. Passo a Passo pelo VS Code

#### 1. Baixe ou clone o projeto
Se você recebeu o projeto em arquivo `.zip`, clique com o botão direito e escolha **Extrair tudo...** (por exemplo, em `Documentos\autocet-unicet`).

Se preferir clonar diretamente do GitHub:

```bash
git clone https://github.com/harlem0x/Projeto-de-extens-o-automa-o-de-salas.git
```

#### 2. Abra a pasta correta no VS Code (Muito Importante!)
Não abra apenas um arquivo solto — abra a **pasta raiz do projeto** (onde está o arquivo `package.json`):

1. No menu superior do VS Code, clique em **File → Open Folder...** *(ou **Arquivo → Abrir Pasta...**)*.
2. Selecione a pasta do projeto (`autocet-unicet`) e clique em **Selecionar Pasta**.

> **Atenção (Windows):** Abrir a pasta correta garante que o terminal já inicie dentro da pasta do projeto e evita cair por engano em `C:\Windows\System32`, onde os comandos do projeto não funcionam.

#### 3. Abra o Terminal Integrado do VS Code
* Pressione o atalho **`Ctrl + '`** (Ctrl + aspas simples, abaixo do `Esc`), **ou**
* Clique no menu superior em **Terminal → New Terminal** *(Novo Terminal)*.

Verifique se o caminho exibido no terminal termina na pasta do projeto (onde está o `package.json`).

#### 4. (Apenas Windows) Libere a permissão do PowerShell se aparecer erro de `ExecutionPolicy`
Se ao executar um comando `npm` no Windows aparecer um erro em vermelho informando que *"a execução de scripts foi desabilitada neste sistema"* (`UnauthorizedAccess` / `ExecutionPolicy`), execute este comando **uma única vez** no terminal e pressione **Enter**:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Se pedir confirmação, digite `S` (ou `Y`) e pressione **Enter**.

#### 5. Instale as dependências do projeto
No terminal do VS Code, execute:

```bash
npm install
```

Aguarde a instalação das bibliotecas definidas no `package.json`. Este passo só precisa ser executado na **primeira vez** (ou quando houver novas dependências).

#### 6. Inicie o sistema
Execute:

```bash
npm run dev
```

O servidor de desenvolvimento será iniciado (`vite --host --open`) e o **navegador abrirá automaticamente** na **Tela 1 (Login)** do AUTOCET (normalmente em `http://localhost:5173`).

> **AVISO IMPORTANTE — NÃO APERTE `Ctrl + C` NO TERMINAL!**
> Enquanto estiver usando o sistema no navegador, **mantenha o terminal do VS Code aberto e rodando**. Pressionar `Ctrl + C` dentro do terminal desliga o servidor local e fará o navegador exibir `ERR_CONNECTION_REFUSED`. Use `Ctrl + C` **apenas** quando terminar de usar o sistema e quiser encerrar o servidor.

---

## 3. Credenciais Padrão de Teste (Equipe de TI)

O acesso ao AUTOCET é restrito a e-mails válidos previamente cadastrados pela Equipe de TI (persistidos em `localStorage`). Assim que a **Tela 1 (Login)** abrir no navegador, utilize qualquer uma das contas abaixo:

| Técnico / Perfil | E-mail de Acesso | Senha Padrão | Cargo |
| :--- | :--- | :--- | :--- |
| **Equipe de TI** | `ti@unicet.edu.br` | `unicet2026` | Técnico de TI |
| **Carlos Mendes (TI)** | `carlos.ti@unicet.edu.br` | `unicet2026` | Analista de Infraestrutura |
| **Ana Beatriz (TI)** | `ana.ti@unicet.edu.br` | `unicet2026` | Especialista IoT / TI |

> **Dicas rápidas:**
> * Na tela de Login, clique em **"Esqueci a senha?"** para testar a redefinição de senha de qualquer conta cadastrada na TI.
> * Após autenticar, acesse **Meu perfil** no menu lateral para **alterar foto**, **editar dados**, **alterar senha** ou **cadastrar/revogar novos membros da Equipe de TI**.

---

## 4. Scripts e Stack Tecnológica (`package.json`)

### 4.1. Scripts Disponíveis

| Comando | Execução | Descrição |
| :--- | :--- | :--- |
| `npm run dev` | `vite --host --open` | Inicia o servidor local e abre automaticamente o navegador |
| `npm run build` | `vite build` | Gera o bundle otimizado de produção na pasta `dist/` |
| `npm run preview` | `vite preview` | Visualiza localmente o build de produção gerado em `dist/` |
| `npm run lint` | `oxlint` | Executa análise estática de código em toda a pasta `src/` |

### 4.2. Tecnologias e Versões Configuradas

| Tecnologia / Ferramenta | Versão no Projeto | Função |
| :--- | :--- | :--- |
| **React** (`react` / `react-dom`) | `^19.3.1` | Construção da interface reativa e gerenciamento de estados |
| **Vite** (`vite`) | `^8.4.0` | Bundler e servidor de desenvolvimento |
| **Plugin React** (`@vitejs/plugin-react`) | `^6.3.0` | Integração JSX e Fast Refresh com Vite |
| **Tailwind CSS** (`tailwindcss`) | `^3.4.19` | Estilização utilitária fiel ao Design System UNI-CET |
| **PostCSS & Autoprefixer** | `^8.5.34` / `^10.7.1` | Processamento CSS e compatibilidade entre navegadores |
| **Lucide React** (`lucide-react`) | `^1.87.0` | Biblioteca de ícones vetoriais padronizados |
| **Oxlint** (`oxlint`) | `^1.94.0` | Linter rápido para verificação estática do código |

---

## 5. Identidade Visual e Design Tokens

A interface preserva a identidade institucional do **UNI-CET Centro Universitário**, utilizando a paleta oficial de verdes institucionais combinada a superfícies neutras de alto contraste para leitura rápida de status operacionais.

### 5.1. Paleta de Cores Institucionais e Semânticas

| Token / Função | Nome da Cor | Hexadecimal | Aplicação na Interface |
| :--- | :--- | :---: | :--- |
| `--color-primary` | Verde Escuro UNI-CET | `#086B43` | Menu lateral fixo, botões primários, títulos institucionais e ícones ativos |
| `--color-secondary` | Verde Institucional | `#16834F` | Estados de *hover*, item selecionado no menu lateral e indicadores *Online* |
| `--color-accent` | Verde Claro | `#A6D9A1` | Ondas institucionais decorativas no rodapé/login, *badges* suaves e realces |
| `--color-surface-tint` | Verde Pastel Institucional | `#E9F5EC` | Fundo de contêineres de ícones, *pills* de status positivo e andar selecionado |
| `--color-bg-primary` | Branco Puro | `#FFFFFF` | Cards de equipamentos, tabelas de histórico, cabeçalho superior e modais |
| `--color-bg-secondary` | Cinza Muito Claro | `#F5F7F6` | Plano de fundo geral das páginas internas e *inputs* de formulário |
| `--color-text-primary` | Cinza Escuro | `#26352E` | Títulos de seções, rótulos de controles, métricas e dados de tabelas |
| `--color-status-success` | Verde Semântico | `#16834F` | Equipamento ligado, porta fechada em segurança, ambiente *Online* e ação com *Sucesso* |
| `--color-status-warning` | Amarelo Âmbar | `#D97706` | Porta aberta em uso ou alerta operacional preventivo |
| `--color-status-danger` | Vermelho Semântico | `#DC2626` | Controlador *Offline*, falha de comunicação IoT e confirmação de saída/revogação |

### Legibilidade e interação

* Textos e formulários em 18 px; informações de apoio e estados em pelo menos 16 px. Títulos de seção em 22 px e títulos de página entre 28 e 34 px. A escala tipográfica é definida no Tailwind para manter consistência entre as telas.
* Botões e campos com altura mínima de 48 px, switches ampliados, contraste reforçado e foco visível para navegação por teclado.
* Tabela de controles exibida integralmente no fluxo da página, com linhas alternadas e cabeçalho das colunas fixo abaixo do cabeçalho da aplicação durante a rolagem da página. As colunas se ajustam à largura disponível, sem área de rolagem interna.
* Layout mais espaçoso, cartões reorganizados conforme a largura disponível, modais com rolagem e respeito à preferência de movimento reduzido.

### 5.2. Iconografia e Elementos Gráficos

* **Biblioteca de Ícones:** `lucide-react`.
* **Mapeamento Semântico:**
  * **Iluminação:** `Lightbulb`
  * **Portas:** `DoorClosed` (fechada/segura) e `DoorOpen` (aberta)
  * **Ar-condicionado:** `Snowflake` com controles `Minus` (`-`), `Plus` (`+`) e `Power`
  * **Andares / Pavimentos:** `Layers`
  * **Categorias de Ambiente:** Ícone numérico `01` emoldurado para Laboratórios, `DoorClosed` para Salas de Aula, `Package` para Depósito e `Users` para Salas de Reunião/Auditório.
* **Assinatura Visual:** Logotipo oficial **UNI-CET Centro Universitário** (`src/assets/unicet_color.png`) e ondas vetoriais decorativas em dois tons de verde (`#A6D9A1` e `#16834F`) no topo da Tela de Login e na base das páginas (`BottomWave`).

---

## 6. Especificação Funcional das 6 Telas

### 6.1. Tela 1 — Login (`src/pages/Login.jsx`)
* **Layout Split-Screen:** Coluna esquerda limpa com o logotipo oficial `unicet_color.png`, título **AUTOCET** e subtítulo *Sistema de Automação UNI-CET*; coluna direita com card de autenticação.
* **Validação Estrita:** Aceita somente e-mails em formato válido previamente cadastrados na Equipe de TI (normalização `.trim().toLowerCase()`) e validação exata de senha.
* **Recursos:** Botão de mostrar/ocultar senha (`Eye` / `EyeOff`) preservando a posição do cursor e modal **"Esqueci a senha?"** para redefinição direta de senha de usuários cadastrados na TI.

### 6.2. Tela 2 — Dashboard (`src/pages/Dashboard.jsx`)
* **Página inicial após o login:** visão geral do uso do campus, acessível pelo item **Dashboard** do menu lateral, com filtro por andar aplicado aos indicadores, gráficos, ações e conectividade.
* **Indicadores reativos:** ambientes ativos (online com luz ou ar ligado), percentual de iluminação e climatização em uso nos ambientes online, salas abertas e fechadas nos ambientes online e percentual de ambientes conectados.
* **Portas:** indicador de salas abertas e gráfico de distribuição entre salas abertas e fechadas, com contagens e percentuais; ambientes offline são excluídos.
* **Gráficos:** barras de uso atual de iluminação, ar-condicionado e portas; comandos por dia nas últimas sete datas com registros, separados entre sucesso e falha.
* **Utilização por andar:** percentual de ambientes ativos, contagem de ambientes offline e acesso aos controles de cada pavimento.
* **Monitoramento:** últimas ações, taxa de sucesso do histórico e lista de ambientes offline com acesso direto ao controle.
* **Origem dos dados:** simulação IoT e histórico compartilhados pela aplicação. Ambientes offline são excluídos do gráfico de equipamentos; os indicadores não representam ocupação física nem consumo de energia. Estados dos equipamentos e histórico reiniciam ao recarregar a página.

### 6.3. Tela 3 — Meu Perfil (`src/pages/Profile.jsx`)
* **Foto e Dados do Perfil:** Upload real de foto de perfil (`PNG`, `JPG`, `JPEG` ou `WEBP` até 2 MB via `FileReader`, sincronizada no perfil e no `Header`), botão **Remover foto**, campos editáveis de **Nome**, **Email** e **Cargo** com **Salvar alterações**, modal de **Alterar senha** (validando a senha atual) e botão **Sair do sistema**.
* **Gestão da Equipe de TI:** Botão **Cadastrar Novo Membro da Equipe de TI** (modal com validação de formato de e-mail, duplicidade e senha mínima de 6 caracteres) e seção **Membros Autorizados da Equipe de TI** com listagem completa e revogação protegida por confirmação.

### 6.4. Tela 4 — Controles em Tabela (`src/pages/FloorsAndRooms.jsx`)
* **Filtros no topo:** todos os andares ou um pavimento específico, busca por nome e status online/offline.
* **Tabela:** uma linha por ambiente e cinco colunas: Sala, Porta, Iluminação, Ar condicionado e Geral. O nome da sala abre os controles detalhados.
* **Switches:** controlam diretamente cada dispositivo. Porta ativada significa aberta; desativada significa fechada. Geral ativa ou desativa os três dispositivos juntos; amarelo indica estado parcial.
* **Alternância em lote:** duplo clique no título de uma coluna desativa todos os dispositivos disponíveis quando todos estão ativos; caso contrário, ativa todos. A ação considera apenas as salas que atendem aos filtros atuais, e salas offline não impedem a alternância das demais. No teclado, use Enter ou Espaço com o título focado. Geral alterna os três dispositivos das salas filtradas pela mesma regra.
* **Sincronização e auditoria:** alterações refletem no dashboard e geram um registro por dispositivo alterado. Dispositivos que já estão no estado solicitado não são alternados. Salas offline permanecem inalteradas e geram registros de falha nas operações em lote.
* **Rolagem:** todas as linhas acompanham a página; o cabeçalho das cinco colunas permanece fixo durante a leitura. Em telas estreitas, as colunas ajustam a largura e os textos quebram linha.

### 6.5. Tela 5 — Controle do Ambiente (`src/pages/RoomControl.jsx`)
* Cabeçalho com botão **Voltar**, badge **Online/Offline** e botão **Simular Offline / Restaurar Conexão Online** para testar cenários de falha de rede.
* **Três Cards de Dispositivos (`src/components/devices/`):**
  1. `LightCard.jsx`: controle de **Iluminação** (*Desligar* / *Ligar*).
  2. `DoorCard.jsx`: controle de **Porta** (*Abrir* com modal de confirmação de segurança / *Fechar*).
  3. `AcCard.jsx`: controle de **Ar-condicionado** (toggle *Ligado/Desligado* e ajuste de temperatura de `16°C` a `28°C` com `-` e `+`).
* **Bloqueio Offline Real:** Quando um ambiente está `Offline`, tentativas de comando não alteram o estado do equipamento, exibem notificação de erro e gravam `Falha` no Histórico.
* **Resumo Inferior (`Status atual`):** Consolida o estado atual dos três equipamentos do ambiente.

### 6.6. Tela 6 — Histórico (`src/pages/History.jsx`)
* Tabela responsiva (desktop) e lista em cards (mobile `< 768px`) com colunas **Data e Hora**, **Usuário**, **Ambiente**, **Equipamento**, **Ação** e **Status** (*Sucesso* ou *Falha*).
* Filtros por período (*Últimos 7 dias*, *Últimos 30 dias*, *Todo o período*), busca por ambiente, filtro por equipamento e filtro por usuário responsável, além de paginação dinâmica.

---

## 7. Diretrizes de UI/UX e Justificativa Tecnológica

| Diretriz / Melhoria | Benefício Operacional para a Equipe de TI |
| :--- | :--- |
| **Sincronização Reativa Global (`AutomationContext`)** | Comandos executados na Tela 5 atualizam instantaneamente os indicadores do Dashboard (Tela 2) e registram logs auditáveis com o nome do técnico logado na Tela 6. |
| **Autenticação e Persistência Local (`localStorage`)** | Credenciais, fotos e novos membros cadastrados pela TI persistem entre recarregamentos da página. |
| **Confirmação em Ações Críticas** | Modais de confirmação antes de abrir portas remotamente, revogar acesso de membros de TI ou encerrar a sessão. |
| **Simulador de Estado Offline** | Permite validar alertas vermelhos, bloqueio real de comandos e notificações no cabeçalho sem depender de hardware físico. |
| **Responsividade Desktop & Mobile** | Menu lateral converte-se em Drawer deslizante e a tabela de histórico adapta-se para cards em telas menores. |

**Por que React?** A arquitetura orientada a estado reativo e a modularização em componentes reutilizáveis (`devices/`, `layout/`, `ui/`, `pages/`) facilitam a manutenção pela equipe de TI e preparam a camada `src/services/iotApiService.js` para substituição futura por integrações reais via API REST, WebSockets ou broker MQTT.

---

## 8. Estrutura de Pastas do Projeto

```text
autocet-unicet/
├── index.html                        # HTML raiz (pt-BR)
├── package.json                      # Dependências e scripts (dev, build, lint, preview)
├── vite.config.js                    # Configuração do Vite + Plugin React
├── tailwind.config.js                # Configuração do Tailwind CSS
├── postcss.config.js                 # Pipeline PostCSS (Tailwind + Autoprefixer)
├── public/
│   ├── favicon.svg                   # Ícone da aplicação
│   └── icons.svg                     # Assets auxiliares públicos
└── src/
    ├── assets/
    │   └── unicet_color.png          # Logotipo oficial UNI-CET Centro Universitário
    ├── components/
    │   ├── devices/
    │   │   ├── AcCard.jsx            # Controle de Ar-condicionado (- / °C / +)
    │   │   ├── DoorCard.jsx          # Controle de Porta com confirmação de segurança
    │   │   └── LightCard.jsx         # Controle de Iluminação
    │   ├── layout/
    │   │   ├── BottomWave.jsx        # Ondas decorativas institucionais do rodapé
    │   │   ├── Header.jsx            # Cabeçalho com notificações e perfil do usuário
    │   │   └── Sidebar.jsx           # Menu lateral fixo (Desktop) e Drawer (Mobile)
    │   └── ui/
    │       ├── ConfirmModal.jsx      # Modais de confirmação, troca de senha e documentação
    │       ├── RoomTypeIcon.jsx      # Ícones categorizados por tipo de ambiente
    │       ├── StatusBadge.jsx       # Badges de status e identidade visual UNI-CET
    │       └── Toast.jsx             # Notificações flutuantes de feedback
    ├── context/
    │   └── AutomationContext.jsx     # Estado global (IoT, autenticação TI, localStorage e logs)
    ├── pages/
    │   ├── Login.jsx                 # Tela 1 — Login e recuperação de senha
    │   ├── Dashboard.jsx             # Tela 2 — Seleção de andares e Resumo Geral
    │   ├── Profile.jsx               # Tela 3 — Meu Perfil, foto e gestão de membros TI
    │   ├── FloorsAndRooms.jsx        # Tela 4 — Seleção de andares e busca de ambientes
    │   ├── RoomControl.jsx           # Tela 5 — Controle individual do ambiente e modo Offline
    │   └── History.jsx               # Tela 6 — Histórico auditável com filtros e paginação
    ├── services/
    │   └── iotApiService.js          # Dados iniciais (20 ambientes, 4 andares) e simulação IoT
    ├── App.jsx                       # Orquestração principal das telas
    ├── index.css                     # Diretivas do Tailwind CSS
    └── main.jsx                      # Ponto de entrada React
```
