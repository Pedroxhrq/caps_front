# CAPS Front

## English

CAPS Front is an Ionic 3 / Angular 5 mobile-oriented front-end for CAPS administrative flows. The app uses Ionic navigation, Cordova mobile assets, HTTP providers for the CAPS API, and Firebase Storage for image uploads.

The current project includes screens for users, visitors, locations, job roles, substances, messages, chats, news image upload, categories, and audit placeholders.

### Main Features

- Side-menu navigation with the main administrative modules.
- User listing, creation, and editing.
- Location listing, creation, and editing.
- Visitor listing, creation, and editing.
- Job role listing, creation, and editing.
- Substance listing, creation, and editing.
- Chat listing and message lists for attendant and visitor views.
- Message form flows that mark the sender as attendant (`A`) or visitor (`V`).
- News registration screen with local image preview and upload to Firebase Storage.
- Initial/scaffolded screens for login, categories, and audit.

### Technology Stack

- Ionic Angular `3.9.2`
- Angular `5.2.11`
- TypeScript `~2.6.2`
- RxJS `5.5.11`
- Firebase `^5.5.8`
- AngularFire `^5.1.0`
- Ionic Native / Cordova resources for Android and iOS

### Project Structure

```text
caps_front/
  config.xml                 Cordova application configuration
  ionic.config.json          Ionic project metadata
  package.json               npm scripts and dependencies
  resources/                 Android and iOS icons/splash screens
  src/
    app/                     Root Ionic module, component, menu, Firebase config
    assets/                  Static assets used by the app
    models/                  TypeScript data models
    pages/                   Ionic pages and page templates
    providers/               HTTP/Firebase service providers
    theme/                   Ionic theme variables
```

### Application Modules

| Module | Main files | Current behavior |
| --- | --- | --- |
| Home | `src/pages/home` | Initial root page. |
| Users | `lista-usuario`, `cadastro` | Lists users and opens the form for create/edit. |
| Locations | `lista-local`, `cadastro-local` | Lists locations and opens the form for create/edit. |
| Visitors | `lista-visitante`, `cadastro-visitante` | Lists visitors and opens the form for create/edit. |
| Job roles | `lista-cargo`, `cadastro-cargo` | Lists roles and opens the form for create/edit. |
| Substances | `lista-entorpecente`, `cadastro-entorpecente` | Lists substances and opens the form for create/edit. |
| Messages | `lista-mensagens-*`, `cadastro-mensagens-*` | Lists messages for a fixed protocol and creates local message objects. |
| Chats | `lista-chat` | Lists open chats returned by the API. |
| News | `cadastro-noticia` | Previews an uploaded image and sends it to Firebase Storage. |
| Categories | `cadastro-categoria`, `lista-categoria` | Scaffolded screens. |
| Audit | `lista-audit` | Scaffolded screen. |
| Login | `login` | Scaffolded screen/provider with a hardcoded sample login object. |

### Backend and External Services

Most data providers call the CAPS API at:

```text
https://caps-ad.herokuapp.com/public
```

Implemented provider routes include:

- `GET /usuarios`
- `GET /usuario/cadastrar/{nome}/{email}/{login}/{senha}/{sexo}/{telefone}/{cpf}/{datanasc}[/{id}]`
- `GET /locais`
- `GET /local/cadastrar/{cidade}/{bairro}[/{id}]`
- `GET /visitantes`
- `GET /visitante/cadastrar/{nome}/{telefone}/{sexo}/{idade}/{local}[/{id}]`
- `GET /cargos`
- `GET /cargo/cadastrar/{nome}/{setor}[/{id}]`
- `GET /entorpecentes`
- `GET /entorpecente/cadastrar/{nome}[/{id}]`
- `GET /chat`
- `GET /chat/{protocolo}/mensagens`

Firebase is initialized through `src/app/app.firebase.config.ts`, which reads runtime values from `window.CAPS_FIREBASE_CONFIG`. Those values should be provided locally by `src/assets/config/firebase.config.js`, which is ignored by Git. `UploadProvider` uses Firebase Storage to upload selected files.

### Prerequisites

- Node.js and npm compatible with the Ionic 3 / Angular 5 toolchain.
- Ionic CLI if you want to use Ionic commands directly.
- Android Studio / Android SDK for Android builds.
- Xcode on macOS for iOS builds.

Because this is an older Ionic project, modern Node.js versions may require compatibility adjustments. If dependency installation fails, try using an older Node.js LTS release that supports Angular 5-era tooling.

### Installation

```bash
npm install
```

### Firebase Local Configuration

Copy the example runtime config and fill it with your Firebase web app values:

```powershell
Copy-Item src/assets/config/firebase.config.example.js src/assets/config/firebase.config.js
```

The generated `src/assets/config/firebase.config.js` file is ignored by Git and must not be committed.

### Running Locally

From the project folder:

```bash
npm start
```

This runs `ionic-app-scripts serve`.

If you have the Ionic CLI installed, you can also try:

```bash
ionic serve
```

### Build and Lint

```bash
npm run build
npm run lint
```

### Mobile Builds

The repository contains Cordova configuration and generated Android/iOS icon and splash resources, but platform folders are not included in the source tree.

Typical Ionic/Cordova flow:

```bash
ionic cordova platform add android
ionic cordova build android
```

For iOS, run the equivalent commands on macOS with Xcode installed:

```bash
ionic cordova platform add ios
ionic cordova build ios
```

### Configuration Notes

- The API base URL is hardcoded inside the providers under `src/providers`.
- Firebase runtime values should be kept only in the ignored `src/assets/config/firebase.config.js` file.
- The Cordova app id is currently `io.ionic.starter`.
- The npm package name is currently `teste`.
- The Cordova display name is currently `MyApp`.

### Development Notes

- CRUD providers store the most recent list response in memory and use that cached list for `listarPorId`.
- Save/update calls currently use API `GET` routes with values embedded in the URL path.
- Message saving in `MensagensProvider.salvar` currently mutates the local `mensagens` array and returns a fake `{ id: "1" }` response instead of persisting through the API.
- `CategoriasProvider`, `AuditProvider`, and parts of the login/news flows are still scaffolded.
- No automated tests are configured in `package.json`.

---

## Português do Brasil

CAPS Front é um front-end Ionic 3 / Angular 5 orientado para aplicativo mobile e voltado a fluxos administrativos do CAPS. O app usa navegação do Ionic, recursos mobile do Cordova, providers HTTP para a API do CAPS e Firebase Storage para upload de imagens.

O projeto atual inclui telas para usuários, visitantes, locais, cargos, entorpecentes, mensagens, chats, upload de imagem para notícia, categorias e estruturas iniciais de auditoria.

### Principais Funcionalidades

- Navegação por menu lateral com os principais módulos administrativos.
- Listagem, cadastro e edição de usuários.
- Listagem, cadastro e edição de locais.
- Listagem, cadastro e edição de visitantes.
- Listagem, cadastro e edição de cargos.
- Listagem, cadastro e edição de entorpecentes.
- Listagem de chats e mensagens nas visões de atendente e visitante.
- Fluxos de cadastro de mensagem que marcam o remetente como atendente (`A`) ou visitante (`V`).
- Tela de cadastro de notícia com pré-visualização local de imagem e upload para o Firebase Storage.
- Telas iniciais/estruturadas para login, categorias e auditoria.

### Tecnologias

- Ionic Angular `3.9.2`
- Angular `5.2.11`
- TypeScript `~2.6.2`
- RxJS `5.5.11`
- Firebase `^5.5.8`
- AngularFire `^5.1.0`
- Ionic Native / recursos Cordova para Android e iOS

### Estrutura do Projeto

```text
caps_front/
  config.xml                 Configuração da aplicação Cordova
  ionic.config.json          Metadados do projeto Ionic
  package.json               Scripts npm e dependências
  resources/                 Ícones e splash screens para Android e iOS
  src/
    app/                     Módulo raiz, componente raiz, menu e config Firebase
    assets/                  Arquivos estáticos usados pelo app
    models/                  Modelos de dados em TypeScript
    pages/                   Páginas Ionic e seus templates
    providers/               Serviços HTTP/Firebase
    theme/                   Variáveis de tema do Ionic
```

### Módulos da Aplicação

| Módulo | Arquivos principais | Comportamento atual |
| --- | --- | --- |
| Home | `src/pages/home` | Página inicial da aplicação. |
| Usuários | `lista-usuario`, `cadastro` | Lista usuários e abre o formulário para cadastro/edição. |
| Locais | `lista-local`, `cadastro-local` | Lista locais e abre o formulário para cadastro/edição. |
| Visitantes | `lista-visitante`, `cadastro-visitante` | Lista visitantes e abre o formulário para cadastro/edição. |
| Cargos | `lista-cargo`, `cadastro-cargo` | Lista cargos e abre o formulário para cadastro/edição. |
| Entorpecentes | `lista-entorpecente`, `cadastro-entorpecente` | Lista entorpecentes e abre o formulário para cadastro/edição. |
| Mensagens | `lista-mensagens-*`, `cadastro-mensagens-*` | Lista mensagens de um protocolo fixo e cria objetos de mensagem localmente. |
| Chats | `lista-chat` | Lista chats abertos retornados pela API. |
| Notícias | `cadastro-noticia` | Pré-visualiza uma imagem selecionada e envia o arquivo para o Firebase Storage. |
| Categorias | `cadastro-categoria`, `lista-categoria` | Telas estruturadas inicialmente. |
| Auditoria | `lista-audit` | Tela estruturada inicialmente. |
| Login | `login` | Tela/provider estruturados inicialmente, com exemplo de login fixo no código. |

### Backend e Serviços Externos

A maior parte dos providers consome a API do CAPS em:

```text
https://caps-ad.herokuapp.com/public
```

Rotas usadas pelos providers implementados:

- `GET /usuarios`
- `GET /usuario/cadastrar/{nome}/{email}/{login}/{senha}/{sexo}/{telefone}/{cpf}/{datanasc}[/{id}]`
- `GET /locais`
- `GET /local/cadastrar/{cidade}/{bairro}[/{id}]`
- `GET /visitantes`
- `GET /visitante/cadastrar/{nome}/{telefone}/{sexo}/{idade}/{local}[/{id}]`
- `GET /cargos`
- `GET /cargo/cadastrar/{nome}/{setor}[/{id}]`
- `GET /entorpecentes`
- `GET /entorpecente/cadastrar/{nome}[/{id}]`
- `GET /chat`
- `GET /chat/{protocolo}/mensagens`

O Firebase é inicializado por `src/app/app.firebase.config.ts`, que lê os valores em tempo de execução a partir de `window.CAPS_FIREBASE_CONFIG`. Esses valores devem ser fornecidos localmente pelo arquivo `src/assets/config/firebase.config.js`, que é ignorado pelo Git. O `UploadProvider` usa o Firebase Storage para enviar arquivos selecionados.

### Pré-requisitos

- Node.js e npm compatíveis com a stack Ionic 3 / Angular 5.
- Ionic CLI, caso queira executar comandos Ionic diretamente.
- Android Studio / Android SDK para builds Android.
- Xcode no macOS para builds iOS.

Como este é um projeto Ionic antigo, versões modernas do Node.js podem exigir ajustes de compatibilidade. Se a instalação das dependências falhar, tente usar uma versão LTS mais antiga do Node.js compatível com ferramentas da época do Angular 5.

### Instalação

```bash
npm install
```

### Configuração Local do Firebase

Copie o arquivo de exemplo de configuração em tempo de execução e preencha com os valores do seu app web no Firebase:

```powershell
Copy-Item src/assets/config/firebase.config.example.js src/assets/config/firebase.config.js
```

O arquivo gerado `src/assets/config/firebase.config.js` é ignorado pelo Git e não deve ser commitado.

### Executando Localmente

A partir da pasta do projeto:

```bash
npm start
```

Esse comando executa `ionic-app-scripts serve`.

Se a Ionic CLI estiver instalada, também é possível tentar:

```bash
ionic serve
```

### Build e Lint

```bash
npm run build
npm run lint
```

### Builds Mobile

O repositório possui configuração Cordova e recursos gerados de ícone/splash para Android e iOS, mas as pastas de plataforma não estão incluídas na árvore do projeto.

Fluxo comum com Ionic/Cordova:

```bash
ionic cordova platform add android
ionic cordova build android
```

Para iOS, execute os comandos equivalentes no macOS com Xcode instalado:

```bash
ionic cordova platform add ios
ionic cordova build ios
```

### Observações de Configuração

- A URL base da API está fixa nos providers em `src/providers`.
- Os valores do Firebase devem ficar apenas no arquivo ignorado `src/assets/config/firebase.config.js`.
- O id Cordova do app atualmente é `io.ionic.starter`.
- O nome do pacote npm atualmente é `teste`.
- O nome de exibição no Cordova atualmente é `MyApp`.

### Observações de Desenvolvimento

- Os providers de CRUD armazenam em memória a última resposta de listagem e usam essa lista em cache no método `listarPorId`.
- As chamadas de cadastro/edição usam atualmente rotas `GET` da API com os valores enviados como partes da URL.
- O método `MensagensProvider.salvar` atualmente altera o array local `mensagens` e retorna uma resposta falsa `{ id: "1" }`, sem persistir a mensagem na API.
- `CategoriasProvider`, `AuditProvider` e partes dos fluxos de login/notícias ainda estão estruturados inicialmente.
- Não há testes automatizados configurados em `package.json`.
