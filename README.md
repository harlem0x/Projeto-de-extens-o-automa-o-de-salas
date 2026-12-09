# AUTOCET — Sistema de Automação UNI-CET

Interface web para monitorar e controlar a iluminação, as portas e o ar-condicionado dos ambientes do **UNI-CET Centro Universitário**.

Desenvolvido pelas turmas **2024.2 e 2025.1** do curso de **Sistemas para Internet**, no projeto de extensão de automação de salas.

[![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://www.npmjs.com/package/react)
[![React DOM](https://img.shields.io/badge/React_DOM-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://www.npmjs.com/package/react-dom)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://www.npmjs.com/package/vite)
[![Plugin React](https://img.shields.io/badge/Plugin_React-646CFF?style=flat-square&logo=vite&logoColor=white)](https://www.npmjs.com/package/@vitejs/plugin-react)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8)](https://www.npmjs.com/package/tailwindcss)
[![PostCSS](https://img.shields.io/badge/PostCSS-DD3A0A?style=flat-square&logo=postcss&logoColor=white)](https://www.npmjs.com/package/postcss)
[![Autoprefixer](https://img.shields.io/badge/Autoprefixer-DD3735?style=flat-square&logo=autoprefixer&logoColor=white)](https://www.npmjs.com/package/autoprefixer)
[![Lucide React](https://img.shields.io/badge/Lucide_React-F56565?style=flat-square&logo=lucide&logoColor=white)](https://www.npmjs.com/package/lucide-react)
[![Oxlint](https://img.shields.io/badge/Oxlint-F7DF1E?style=flat-square&logo=oxc&logoColor=black)](https://www.npmjs.com/package/oxlint)
[![Tipos React](https://img.shields.io/badge/Tipos_React-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.npmjs.com/package/@types/react)
[![Tipos React DOM](https://img.shields.io/badge/Tipos_React_DOM-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.npmjs.com/package/@types/react-dom)

## Sobre o projeto

O AUTOCET reúne um dashboard de uso, controles individuais e em lote, histórico de ações, cadastro de salas, reservas de ambientes e gestão local de usuários da equipe de TI. A demonstração começa com **20 ambientes**, distribuídos entre **Subsolo, 1º Andar, 2º Andar e 3º Andar**.

A aplicação funciona como uma **simulação de automação IoT no navegador**. Os comandos atualizam o estado compartilhado das telas e registram ações no histórico, sem conexão com equipamentos físicos ou servidor de autenticação.

## Sumário

- [Executar localmente](#executar-localmente)
- [Acesso de demonstração](#acesso-de-demonstração)
- [Funcionalidades](#funcionalidades)
- [Como usar a tabela de controles](#como-usar-a-tabela-de-controles)
- [Interface e acessibilidade](#interface-e-acessibilidade)
- [Dados e persistência](#dados-e-persistência)
- [Comandos disponíveis](#comandos-disponíveis)
- [Tecnologias](#tecnologias)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Créditos](#créditos)

## Executar localmente

### Pré-requisitos

- **Node.js e npm** instalados. Os requisitos das ferramentas instaladas aceitam Node.js `^20.19.0` ou `>=22.12.0`.
- Um navegador atualizado.
- Git, caso utilize a opção de clonagem. Também é possível baixar e extrair o repositório como ZIP.

Um editor como o VS Code é opcional. Execute os comandos na pasta que contém o arquivo `package.json`.

### Instalação

```bash
git clone https://github.com/harlem0x/Projeto-de-extens-o-automa-o-de-salas.git
cd Projeto-de-extens-o-automa-o-de-salas
npm ci
npm run dev
```

O comando de desenvolvimento inicia o Vite e solicita a abertura do navegador. Acesse o endereço informado no terminal, normalmente **[http://localhost:5173](http://localhost:5173)**. Se a porta estiver ocupada, o Vite poderá usar outra.

Mantenha o terminal aberto enquanto utiliza o sistema. Para encerrar o servidor, pressione `Ctrl + C`.

O script utiliza `--host`, permitindo acesso pela rede local quando a configuração da máquina e do firewall permitir. O terminal informa os endereços disponíveis.

### Dificuldades comuns

| Situação | Como resolver |
| --- | --- |
| `node` ou `npm` não reconhecido | Instale o Node.js pelo [site oficial](https://nodejs.org/) e reabra o terminal. |
| Erro de compatibilidade do Node.js | Confira `node --version` e os requisitos acima. |
| `package.json` não encontrado | Abra o terminal na raiz do projeto. |
| PowerShell bloqueia a execução de `npm.ps1` | Utilize `npm.cmd ci` e `npm.cmd run dev`, ou abra o Prompt de Comando. |
| Navegador não abre automaticamente | Copie o endereço exibido pelo Vite para o navegador. |
| Usuário criado na janela normal não consegue entrar em guia anônima | Encerre a sessão atual e use a mesma janela normal e o mesmo endereço do cadastro; os dados são locais e não são compartilhados com a navegação anônima. |
| Tela branca e dependências do Vite retornando erro 504 | Encerre o servidor e execute `npm run dev -- --force` para reconstruir o cache de dependências. |
| Conexão recusada ao acessar a aplicação | Verifique se o servidor continua em execução e utilize a porta exibida no terminal. |

## Acesso de demonstração

As contas iniciais compartilham a senha **`unicet2026`**:

| Nome | E-mail | Cargo |
| --- | --- | --- |
| Equipe de TI | `ti@unicet.edu.br` | Técnico de TI |
| Carlos Mendes (TI) | `carlos.ti@unicet.edu.br` | Analista de Infraestrutura |
| Ana Beatriz (TI) | `ana.ti@unicet.edu.br` | Especialista IoT / TI |

Administradores e professores utilizam o mesmo formulário de login. Os dados dessas contas podem ser alterados no perfil e persistem no navegador. Uma guia anônima usa um armazenamento separado e não encontra usuários criados na janela normal. Para testar outra conta cadastrada, encerre a sessão atual e entre na outra conta na mesma janela normal e no mesmo endereço. Se a senha já tiver sido modificada, utilize a senha cadastrada ou o fluxo demonstrativo **Esqueci a senha?**.

## Funcionalidades

### Login

- Validação do formato do e-mail e conferência das credenciais cadastradas localmente.
- Mostrar ou ocultar senha.
- Redefinição demonstrativa de senha para contas cadastradas, sem envio de e-mail.

### Dashboard

Página inicial após o login, com filtro por andar aplicado aos indicadores, gráficos, últimas ações e conectividade.

| Indicador | O que representa |
| --- | --- |
| Ambientes ativos | Ambientes online com iluminação ou ar-condicionado ligado, em relação ao total filtrado. |
| Iluminação em uso | Percentual de ambientes online com luz ligada. |
| Climatização em uso | Percentual de ambientes online com ar-condicionado ligado. |
| Salas abertas | Quantidade de salas com porta aberta em relação aos ambientes online, acompanhada da contagem de portas fechadas. |
| Ambientes online | Percentual de ambientes conectados, com contagens online e offline. |

O dashboard também apresenta:

- Gráfico de distribuição de **salas abertas e fechadas**, com quantidades e percentuais.
- Barras de uso atual da iluminação, climatização e portas.
- Comandos por dia nas **últimas sete datas com registros**, separados entre sucesso e falha.
- Utilização por andar e atalhos para os respectivos controles.
- Últimas ações, taxa de sucesso do histórico e alertas de ambientes offline.

Os gráficos de equipamentos e portas excluem ambientes offline. Porta aberta ou fechada representa o estado do dispositivo; os indicadores não medem ocupação física, tempo de uso ou consumo de energia.

### Solicitação de sala e acompanhamento

Tela acessível pelo menu **Solicitação de sala**, com visualização conforme as permissões:

- **Usuário comum:** acessa diretamente o formulário de solicitação e suas próprias reservas agendadas ou em uso, com os controles e a opção de cancelar.
- **Administrador ou usuário com a permissão Acompanhar todas as solicitações de sala:** acessa uma visão geral dos agendamentos de todos os usuários. O botão **Nova solicitação** abre uma página separada para consultar disponibilidade e reservar. O menu continua destacado nessa página, e um botão permite voltar aos agendamentos.

O acompanhamento administrativo possui busca por sala, solicitante ou finalidade, filtros por situação, data e andar, além de contagens de solicitações agendadas e em uso. Por padrão exibe agendadas e em uso; os filtros também permitem consultar encerradas e canceladas. O acompanhamento não concede controle sobre reservas de terceiros.

O formulário de solicitação mantém dois modos de consulta:

- **Horários de uma sala:** selecione a sala e a data para visualizar intervalos livres e reservados. Escolha um intervalo disponível ou informe o início e término desejados no formulário de confirmação.
- **Salas por data e horário:** informe uma data, início e término para encontrar salas ativas sem conflitos nesse período. Reserve diretamente uma das salas encontradas.

A finalidade é opcional. A confirmação verifica novamente as reservas salvas antes de gravar, bloqueando sobreposições na mesma sala. Intervalos consecutivos são permitidos. Nesta interface, início e término são informados para o mesmo dia; horários seguem o fuso local do navegador.

Na tela inicial, **Minhas reservas** exibe somente as reservas em andamento e futuras do usuário conectado. Cada reserva tem uma tabela com apenas sua sala e os mesmos switches de porta, iluminação, ar-condicionado e Geral da tela Controles. Os comandos são liberados durante o período reservado e validados novamente no momento do envio; reservas futuras, encerradas ou canceladas não concedem controle. Salas desativadas ou offline também não recebem comandos.

A seção **Minhas reservas**, no formulário de solicitação e na tela inicial quando disponível, mostra apenas as próprias reservas agendadas ou em uso. Cada cartão permite cancelar a reserva. O cancelamento preserva o registro para o acompanhamento administrativo e libera o intervalo.

**Permissões:** é necessário ter acesso a Solicitar salas para reservar e controlar os dispositivos das próprias reservas. Professor tem esse acesso por padrão; Administrador pode personalizá-lo. Professores sem acesso ao dashboard encontram Minhas reservas na própria tela de solicitação.

**Persistência:** as reservas são salvas no `localStorage`, compartilhadas entre as contas da mesma origem e sincronizadas entre abas desse navegador. Não há backend, sincronização entre computadores ou garantia transacional para gravações simultâneas em abas diferentes. Em caso de erro de leitura ou gravação, a interface informa a falha; dados inválidos não são apagados automaticamente. Os horários das reservas usam a data real do navegador, independentemente dos timestamps demonstrativos do histórico de dispositivos.

### Controles

Tabela com uma linha por ambiente e cinco colunas: **Sala, Porta, Iluminação, Ar condicionado e Geral**.

- Filtros por andar, nome do ambiente e status de conexão.
- Ordenação por nome, andar ou tipo nos dois sentidos, além de online ou offline primeiro; nomes numéricos seguem ordem natural. A ordenação mantém os filtros e o alcance dos comandos em lote.
- Switches para comandos individuais e para os três dispositivos da sala em conjunto.
- Comandos em lote pelo título da coluna, restritos às salas filtradas.
- Nome da sala como atalho para o controle detalhado.
- Todas as linhas no fluxo de rolagem da página, com cabeçalho das colunas fixo abaixo do cabeçalho da aplicação.

### Gerenciar salas

Tela acessível pelo menu **Gerenciar salas**, em computadores e celulares.

- Cadastro de nome, andar e tipo de ambiente, com opção de disponibilizar a sala imediatamente.
- Validação de nome obrigatório com até 80 caracteres e prevenção de nomes duplicados no mesmo andar, inclusive entre salas desativadas.
- Busca por nome e filtros por andar e situação do cadastro.
- Ordenação por nome, andar, tipo ou situação, nos dois sentidos, compartilhada entre lista e matriz. Nomes com números usam ordem natural (Sala 2 antes de Sala 10).
- Seletor de visualização em **Lista** ou **Matriz** de cartões, com os mesmos filtros e switches de ativação nos dois modos.
- Ativação e desativação por switch, sem excluir o cadastro ou os registros anteriores.
- Salas ativas entram automaticamente nos controles, indicadores de equipamentos e alertas de conexão.
- Salas desativadas são excluídas dos comandos individuais e em lote; o histórico anterior continua disponível.
- Cadastro e situação de ativação persistidos no navegador. Se não for possível salvar, a tela informa o erro e não aplica a alteração.

Novas salas começam online na simulação, com porta fechada, iluminação e ar desligados. **Ativa/desativada** define a disponibilidade administrativa da sala; **online/offline** indica a conexão simulada. Desativar uma sala não envia comandos aos dispositivos.

### Controle detalhado do ambiente

- Ligar e desligar iluminação.
- Abrir e fechar a porta; a abertura nessa tela solicita confirmação.
- Ligar e desligar ar-condicionado e ajustar a temperatura entre **16 °C e 28 °C**.
- Simular perda e restauração da conexão do controlador.
- Consultar o estado dos três dispositivos e o resultado dos comandos.

### Histórico

- Registros com data e hora, usuário, ambiente, equipamento, ação e resultado.
- Filtros por período demonstrativo, ambiente, equipamento e usuário.
- Paginação, tabela em telas maiores e cartões em telas menores.
- Registro de falhas em tentativas de comando para ambientes offline.

### Meu perfil

- Edição de nome, e-mail e cargo.
- Upload de foto em PNG, JPG, JPEG ou WEBP, com limite de 2 MB, e opção de remoção.
- Alteração de senha mediante conferência da senha atual.
- Atalho para a tela de gerenciamento de usuários.

### Gerenciar usuários

Tela acessível pelo menu **Gerenciar usuários**, em computadores e celulares.

- Cadastro de nome, e-mail, cargo e senha inicial de pelo menos seis caracteres, com opção de ativar o acesso imediatamente.
- Edição de nome, e-mail, cargo, tipo de usuário e permissões, preservando senha, foto e situação de ativação.
- Ativação e desativação por switch, mantendo o cadastro para futura reativação.
- Busca por nome, e-mail ou cargo, filtro de situação e ordenação por nome, cargo ou contas ativas/desativadas primeiro.
- Bloqueio de login e de recuperação de senha para contas desativadas. A reativação libera novamente o acesso com a senha anterior.
- Proteção contra desativação da própria conta durante a sessão.
- Atualização do perfil e do cabeçalho ao editar os dados do usuário atual.
- Persistência local e validação de e-mails duplicados, inclusive de usuários desativados. Contas anteriores sem situação definida permanecem ativas.
- Orientações nos ícones de ajuda, sem mensagens permanentes ocupando a tela.

Os dados continuam no armazenamento deste navegador. Não há sincronização com servidor ou outros navegadores.

### Tipos de usuário e permissões

| Tipo | Acesso padrão | Tela inicial |
| --- | --- | --- |
| Administrador | Todas as telas e funcionalidades. | Dashboard. |
| Professor | Solicitar salas, controlar as próprias reservas durante o período e Meu perfil. | Solicitação de sala, com Minhas reservas. |

Em **Gerenciar usuários**, o administrador pode alterar o tipo e as permissões de qualquer conta, inclusive a própria. O último administrador ativo não pode ser desativado nem convertido em Professor. Novos usuários começam como Professores; contas cadastradas antes da implementação dos tipos são migradas como Administradores para manter o acesso anterior.

O formulário permite personalizar o acesso ao dashboard, controles gerais, solicitação de salas, acompanhamento de todas as solicitações, perfil, cadastro de salas, gestão de usuários e histórico. A permissão de acompanhamento é administrativa e independente da permissão de criar reservas; sem a segunda, o usuário pode acompanhar, mas não abrir uma nova solicitação. Administrador sempre tem acesso completo; ao trocar o tipo, o formulário restaura as permissões padrão do tipo selecionado. Conceder **Gerenciar usuários** a um Professor delega também a edição de tipos e permissões.

Menus e atalhos acompanham as permissões. As telas verificam o acesso e as ações de cadastro, edição, comandos e reservas também validam a permissão necessária. Alterações no próprio acesso redirecionam para uma tela permitida. Alterações salvas em outra aba dessa origem atualizam a sessão; uma conta desativada é desconectada. O campo **Cargo** é informativo e não define permissões.

As permissões fazem parte da simulação local no navegador. Uma implantação com backend deve aplicar a autorização também no servidor.

### Rodapé

Presente no login e nas páginas internas, com identificação do AUTOCET e da UNI-CET, indicação do ambiente de simulação, ano atual e créditos às turmas responsáveis pelo desenvolvimento.

## Como usar a tabela de controles

### Switches por sala

| Coluna | Ativado | Desativado |
| --- | --- | --- |
| Porta | Porta aberta | Porta fechada |
| Iluminação | Luz ligada | Luz desligada |
| Ar condicionado | Aparelho ligado | Aparelho desligado |
| Geral | Porta aberta, luz ligada e ar ligado | Porta fechada, luz desligada e ar desligado |

O switch **Geral** aparece em amarelo com o texto **Parcial** quando os dispositivos da sala estão em estados diferentes. Ao ativá-lo nesse estado, os três dispositivos são ativados.

### Alternância em lote

1. Selecione o andar e, se necessário, refine a busca e o status.
2. Dê **dois cliques no título de uma coluna de dispositivos**.
3. Se todos os dispositivos online dessa coluna estiverem ativos, a ação **desativa todos**. Caso contrário, **ativa todos**.

O cabeçalho indica a próxima ação. Pelo teclado, foque o título e pressione **Enter** ou **Espaço**. A coluna **Geral** aplica a mesma regra aos três dispositivos das salas filtradas.

Salas fora dos filtros não são alteradas. Salas offline não impedem a alternância das demais: seus estados permanecem inalterados e as tentativas em lote geram falhas no histórico. Switches individuais de salas offline ficam desabilitados.

Cada dispositivo efetivamente alterado gera um registro. Dispositivos online que já estão no estado solicitado não são alternados nem geram registros redundantes. Os comandos da tabela são diretos, inclusive os de abertura de portas.

## Interface e acessibilidade

- **Fonte institucional:** Montserrat variável, a fonte principal identificada no HTML e no tema da página oficial salva em `reference/`. O arquivo é servido localmente em `public/fonts/montserrat-variable.woff2`, com pré-carregamento e `font-display: swap`, sem depender do site institucional para abrir o AUTOCET. A licença está em `public/fonts/OFL-Montserrat.txt`.
- **Tipografia:** textos e formulários em 18 px, informações de apoio em 16 px, títulos de seção em 22 px e títulos de página entre 28 e 34 px, nos tamanhos padrão do navegador.
- **Interação:** botões e campos com altura mínima de 48 px, switches ampliados e estados acompanhados de texto.
- **Navegação:** foco visível, atalho para pular ao conteúdo e operação por teclado nos comandos em lote.
- **Layout:** menu oculto por padrão em todas as telas, aberto pelo ícone no cabeçalho como um painel sobreposto, sem reservar espaço do conteúdo. A largura acompanha os nomes, limitada à janela; ao selecionar uma tela, clicar fora ou pressionar Esc, o menu fecha. O foco retorna ao botão e a rolagem do fundo fica bloqueada enquanto o painel está aberto; tabela de controles ajustada à largura disponível, sem rolagem interna.
- **Ajuda contextual:** ícones de interrogação próximos a títulos e controles exibem orientações específicas somente ao clicar. A janela mantém o foco, permite fechar com Esc, botão ou clique fora e devolve o foco ao ícone. Alertas de erro e de conexão continuam visíveis quando necessários.
- **Feedback:** notificações de resultado, alertas de conexão e atualização compartilhada entre as telas.
- **Movimento:** respeito à preferência de movimento reduzido do sistema.

A identidade visual utiliza o logotipo da UNI-CET, ícones do Lucide e ondas decorativas no rodapé. Os favicons oficiais em SVG, ICO e PNG (96 × 96), além do ícone Apple Touch (180 × 180), ficam em `public/` e são declarados no `index.html`.

Os arquivos institucionais foram obtidos dos endereços declarados no HTML salvo: [Montserrat](https://unicet.edu.br/assets/4bc7eea3/fonts/montserrat-variable.woff2), [favicon SVG](https://unicet.edu.br/assets/4bc7eea3/img/icons/favicon.svg), [favicon ICO](https://unicet.edu.br/assets/4bc7eea3/img/icons/favicon.ico), [favicon PNG](https://unicet.edu.br/assets/4bc7eea3/img/icons/favicon-96x96.png) e [Apple Touch Icon](https://unicet.edu.br/assets/4bc7eea3/img/icons/apple-touch-icon.png).

| Aplicação | Cor |
| --- | --- |
| Verde principal | `#086B43` |
| Verde secundário e estados positivos | `#16834F` |
| Verde de destaque | `#A6D9A1` |
| Superfície verde suave | `#E9F5EC` |
| Fundo das páginas | `#F5F7F6` |
| Texto principal | `#26352E` |
| Alerta | `#D97706` |
| Erro | `#DC2626` |

A família Montserrat é definida diretamente em `--font-primary` no CSS global, utilizada pelo documento, pelo corpo da página e pela classe `font-sans` do Tailwind. A escala tipográfica é configurada em [tailwind.config.js](tailwind.config.js). Os estilos globais, o foco e o posicionamento do cabeçalho da tabela ficam em [src/index.css](src/index.css).

## Dados e persistência

| Informação | Armazenamento | Ao recarregar a página |
| --- | --- | --- |
| Usuários cadastrados, tipo, permissões, situação ativa/desativada, senhas, dados do perfil e fotos | `localStorage` do navegador | Permanecem disponíveis nesse navegador e nessa origem. |
| ID do usuário ativo | `localStorage` do navegador | Permanece salvo; a navegação inicia novamente no login. |
| Reservas confirmadas e canceladas | `localStorage` do navegador | Permanecem disponíveis e continuam bloqueando os intervalos confirmados. |
| Cadastro das salas (nome, andar e tipo) e situação ativa/desativada | `localStorage` do navegador | Permanecem disponíveis nesse navegador e nessa origem. |
| Estados dos equipamentos, conexão dos ambientes e histórico de ações | Estado React em memória | Retornam aos dados iniciais da demonstração; salas novas começam com equipamentos desligados e porta fechada. |
| Filtros e navegação | Estado React em memória | Retornam aos valores iniciais. |

A autenticação e a recuperação de senha são locais, e as senhas da demonstração são armazenadas em texto no `localStorage`. O projeto não implementa autenticação de produção nem compartilhamento de dados entre navegadores.

Os registros iniciais utilizam datas demonstrativas. Atualmente, `getCurrentTimestamp` mantém uma data fixa e utiliza o horário local para novos registros; os filtros de período do histórico utilizam a classificação demonstrativa `period`. O gráfico diário agrupa os registros pela data informada no histórico.

A integração com hardware ou serviços externos ainda não está implementada. Os dados iniciais ficam em [iotApiService.js](src/services/iotApiService.js), e as regras dos comandos em lote ficam em [roomCommands.js](src/services/roomCommands.js).

## Comandos disponíveis

Execute na raiz do projeto:

| Comando | Finalidade |
| --- | --- |
| `npm ci` | Instala as dependências conforme o `package-lock.json`. |
| `npm run dev` | Inicia o servidor de desenvolvimento com acesso pela rede e abertura do navegador. |
| `npm run build` | Gera a aplicação de produção em `dist/`. |
| `npm run preview` | Serve o build de produção para conferência local; execute o build antes. |
| `npm run lint` | Executa a análise estática com Oxlint. |
| `npm test` | Executa os testes dos comandos em lote, do cadastro de salas, da gestão de usuários e das reservas com o test runner do Node.js. |

Os testes cobrem conflitos de reserva, cancelamento, controles por titular e horário, agenda diária, persistência, validação e persistência do cadastro, login e ativação de usuários, proteção da própria conta, bloqueio de salas desativadas, alterações restritas às salas selecionadas, ativação e desativação geral, bloqueio de salas offline, prevenção de duplicidade, seleção vazia e alternância das colunas.

## Tecnologias

| Pacotes | Função |
| --- | --- |
| `react` e `react-dom` | Componentes, renderização e estado da interface. |
| `vite` e `@vitejs/plugin-react` | Servidor de desenvolvimento, compilação e atualização de componentes. |
| `tailwindcss` | Estilização e escala tipográfica. |
| `postcss` e `autoprefixer` | Processamento dos estilos CSS. |
| `lucide-react` | Ícones da interface. |
| `oxlint` | Análise estática. |
| `@types/react` e `@types/react-dom` | Definições de tipos de apoio às ferramentas de desenvolvimento. |

As dependências são declaradas em [package.json](package.json), com resolução registrada em [package-lock.json](package-lock.json). Os gráficos são construídos com HTML e CSS, sem biblioteca adicional de gráficos.

## Estrutura do projeto

```text
.
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .oxlintrc.json
├── public/                         # Favicons institucionais e arquivos públicos
│   └── fonts/                      # Montserrat variável e licença OFL
└── src/
    ├── assets/                     # Imagens e logotipo da UNI-CET
    ├── components/
    │   ├── devices/                # Cards, tabela compartilhada de controles e minhas reservas
    │   ├── layout/
    │   │   ├── BottomWave.jsx      # Ondas decorativas
    │   │   ├── Footer.jsx          # Identificação institucional e créditos
    │   │   ├── Header.jsx          # Notificações, perfil e menu móvel
    │   │   └── Sidebar.jsx         # Navegação principal
    │   └── ui/                     # Modais, badges, ícones e notificações
    ├── context/
    │   ├── AutomationContext.jsx   # Provider, estado compartilhado e ações
    │   └── automationState.js      # Contexto e hook estáveis durante o Fast Refresh
    ├── hooks/
    │   └── useCurrentTime.js        # Atualização dos horários de reserva na interface
    ├── pages/
    │   ├── Login.jsx
    │   ├── Dashboard.jsx
    │   ├── FloorsAndRooms.jsx      # Tabela de controles e filtros
    │   ├── RoomManagement.jsx      # Cadastro, ativação e desativação de salas
    │   ├── RoomControl.jsx         # Controle detalhado de um ambiente
    │   ├── History.jsx
    │   ├── ReservationOverview.jsx # Acompanhamento administrativo de todas as solicitações
    │   ├── RoomRequests.jsx        # Consulta de disponibilidade e reservas próprias
    │   ├── UserManagement.jsx      # Cadastro, edição e ativação de usuários
    │   └── Profile.jsx
    ├── services/
    │   ├── permissions.js        # Tipos, permissões, migração e acesso às telas
    │   ├── permissions.test.js   # Testes de autorização e último administrador
    │   ├── createId.js           # Identificadores das ações
    │   ├── reservations.js        # Disponibilidade, reservas, cancelamento e persistência
    │   ├── reservations.test.js   # Testes de agendamentos e controles por reserva
    │   ├── reservationViews.js    # Escopo, situações e filtros do acompanhamento
    │   ├── reservationViews.test.js # Testes de privacidade e acompanhamento
    │   ├── reservationDates.js    # Datas e horários locais de reservas
    │   ├── iotApiService.js        # Ambientes, registros e timestamps demonstrativos
    │   ├── roomCommands.js         # Regras de comandos em lote
    │   ├── roomCommands.test.js    # Testes das regras de comandos
    │   ├── roomRegistry.js         # Validação e persistência do cadastro de salas
    │   ├── roomRegistry.test.js    # Testes do cadastro e da ativação
    │   ├── userRegistry.js         # Regras de edição, acesso e ativação de usuários
    │   └── userRegistry.test.js    # Testes de usuários
    ├── App.jsx                     # Composição das telas
    ├── index.css                   # Estilos globais e cabeçalho fixo da tabela
    └── main.jsx                    # Entrada da aplicação
```

## Créditos

**Desenvolvido pelas turmas 2024.2 e 2025.1 do curso de Sistemas para Internet do Centro Universitário UNI-CET.**

Projeto de extensão de automação de salas voltado à demonstração do monitoramento e controle dos ambientes acadêmicos.
