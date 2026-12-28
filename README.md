# 🚀 SGP — Sistema de Gestão de Projetos | Front-end

[React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)

[Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)

[JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)

[Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)

[JWT](https://img.shields.io/badge/JWT-Authentication-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

## 📖 Sobre o projeto

O SGP — Sistema de Gestão de Projetos é uma aplicação web
full-stack desenvolvida para facilitar o gerenciamento de
usuários, projetos e tarefas.

Este repositório contém o front-end da aplicação, desenvolvido
com React, Vite e Bootstrap, integrado a uma API REST
desenvolvida em Java com Spring Boot.

A aplicação possui autenticação JWT, gerenciamento de sessão,
dashboard com indicadores gráficos, interface responsiva e
suporte aos temas claro e escuro.

## 🎯 Objetivos

- Aplicar conceitos de desenvolvimento front-end.
- Consumir uma API REST utilizando Axios.
- Implementar autenticação e gerenciamento de sessão com JWT.
- Desenvolver componentes reutilizáveis.
- Organizar o código de forma modular.
- Aplicar boas práticas de versionamento com Git.
- Desenvolver uma aplicação full-stack integrada.

## ✨ Funcionalidades

### 🔐 Autenticação

- Login de usuários.
- Autenticação utilizando JWT.
- Renovação do access token com refresh token.
- Opção de manter o usuário conectado.
- Proteção de rotas.
- Encerramento de sessão.

### 📊 Dashboard

- Indicadores de usuários, projetos e tarefas.
- Gráficos de acompanhamento.
- Visualização de status e prioridades.
- Informações obtidas através da API REST.

### 👥 Gerenciamento de usuários

- Cadastro de usuários.
- Listagem de usuários.
- Edição de informações.
- Exclusão de registros.
- Gerenciamento de status.

### 📁 Gerenciamento de projetos

- Cadastro de projetos.
- Listagem de projetos.
- Edição de informações.
- Definição de responsáveis.
- Controle de status.
- Exclusão de projetos.

### 📋 Gerenciamento de tarefas

- Cadastro de tarefas.
- Associação de tarefas aos projetos.
- Listagem e edição de tarefas.
- Definição de prioridades.
- Acompanhamento de status.
- Exclusão de tarefas.

### 🎨 Interface

- Layout responsivo.
- Tema claro e escuro.
- Componentes reutilizáveis.
- Modais de confirmação.
- Feedback visual das operações.
- Página personalizada de erro 404.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Finalidade |
| --- | --- |
| React | Construção da interface |
| Vite | Ambiente de desenvolvimento e build |
| JavaScript | Linguagem de programação |
| HTML5 | Estrutura da aplicação |
| CSS3 | Estilização |
| Bootstrap | Layout e responsividade |
| Axios | Comunicação HTTP com a API |
| React Router DOM | Gerenciamento de rotas |
| Chart.js | Visualização de gráficos |
| React Chart.js 2 | Integração dos gráficos com React |
| JWT | Autenticação |
| npm | Gerenciamento de dependências |
| Git | Controle de versão |
| GitHub | Hospedagem do código-fonte |

## 🏗️ Arquitetura da aplicação

A aplicação possui uma estrutura modular, separando páginas,
componentes reutilizáveis, serviços e recursos visuais.

```mermaid
flowchart TD
    A[Usuario] --> B[Interface React]
    B --> C[React Router]
    C --> D[Paginas e Componentes]
    D --> E[Camada de Servicos]
    E --> F[Axios e Interceptors JWT]
    F <-->|HTTP / JSON| G[API REST Spring Boot]
    G --> H[(MySQL)]
```

## 📂 Estrutura do projeto

```
sgp-react-web/
├── docs/
│   └── screenshots/
│       ├── login.webp
│       ├── dashboard-light.webp
│       ├── dashboard-dark.webp
│       ├── usuarios.webp
│       ├── projetos.webp
│       ├── tarefas.webp
│       └── confirmacao-exclusao.webp
├── public/
│   └── favicon.png
├── src/
│   ├── componentes/
│   │   ├── Cabecalho/
│   │   ├── EntradaForm/
│   │   ├── EstadoPagina/
│   │   ├── Modal/
│   │   ├── Rodape/
│   │   └── Interface.jsx
│   ├── imagens/
│   ├── paginas/
│   │   ├── Dashboard/
│   │   ├── Login/
│   │   ├── Pagina404/
│   │   ├── ProjetoForm/
│   │   ├── Projetos/
│   │   ├── TarefaForm/
│   │   ├── Tarefas/
│   │   ├── UsuarioForm/
│   │   └── Usuarios/
│   ├── servicos/
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── projetos.js
│   │   ├── tarefas.js
│   │   └── usuarios.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── index.jsx
├── .env.example
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

## ⚙️ Pré-requisitos

Antes de executar o projeto, é necessário possuir:

- Node.js 22.12+ ou uma versão LTS compatível com o Vite 8.
- npm.
- Git.
- API REST do SGP em execução.

Ambiente utilizado durante o desenvolvimento:

- Node.js 24.19.0.
- npm 11.17.0.
- Vite 8.4.6.

## 🚀 Instalação e execução

### 1. Clonar o repositório

```bash
git clone https://github.com/WillamsRamos/sgp-react-web.git
```

### 2. Acessar o diretório

```bash
cd sgp-react-web
```

### 3. Instalar as dependências

```bash
npm ci
```

### 4. Executar a aplicação

```bash
npm run dev
```

A aplicação estará disponível em:

[http://localhost:3000](http://localhost:3000/)

## 🔗 Integração com o backend

O front-end consome a API REST do Sistema de Gestão de Projetos,
desenvolvida com Java, Spring Boot, Spring Security, JWT,
Spring Data JPA, Flyway e MySQL.

Repositório do backend:

[sgp-spring-api](https://github.com/WillamsRamos/sgp-spring-api)

Por padrão, a API utiliza a porta 8000.

| Serviço | Endereço |
| --- | --- |
| Front-end | [http://localhost:3000](http://localhost:3000/) |
| API REST | http://localhost:8000/api/ |
| Swagger | http://localhost:8000/api/docs |
| Health Check | http://localhost:8000/health |

## 🔧 Variáveis de ambiente

Por padrão, a aplicação utiliza o hostname atual do navegador
para determinar o endereço da API.

```jsx
const baseURL = import.meta.env.VITE_API_URL
  || `http://${window.location.hostname}:8000/api/`;
```

Para configurar um endereço personalizado, copie o arquivo
`.env.example`:

```bash
cp -n .env.example .env.local
```

Descomente e ajuste a variável:

```
VITE_API_URL=http://localhost:8000/api/
```

Reinicie o servidor de desenvolvimento após realizar alterações.

> As variáveis com prefixo VITE_ podem ser disponibilizadas
no navegador. Nunca armazene senhas, chaves privadas,
segredos JWT ou outras credenciais nessas variáveis.
>

## 📱 Acesso pela rede local

O Vite está configurado para permitir acesso por outros
dispositivos conectados à mesma rede local.

Para acessar pelo celular, utilize o endereço IP apresentado
pelo Vite no terminal.

Exemplo:

```
http://192.168.1.100:3000
```

O backend também deve estar acessível pela rede local.

Para utilizar a identificação automática do endereço da API,
mantenha a variável VITE_API_URL sem definição.

Utilize essa configuração apenas em redes confiáveis.

## 🔐 Fluxo de autenticação

```mermaid
sequenceDiagram
    participant U as Usuario
    participant F as Front-end React
    participant A as API Spring Boot

    U->>F: Informa e-mail e senha
    F->>A: POST /api/auth/login
    A-->>F: Access Token e Refresh Token
    F->>F: Armazena os tokens
    F->>A: Requisicao com Bearer Token
    A-->>F: Dados da aplicacao

    opt Access Token expirado
        F->>A: POST /api/auth/refresh
        A-->>F: Novo Access Token
        F->>A: Repete a requisicao original
        A-->>F: Dados da aplicacao
    end
```

### Gerenciamento de sessão

- localStorage: quando a opção “Mantenha-me conectado”
estiver selecionada.
- sessionStorage: quando a opção não estiver selecionada.
- Interceptors do Axios: adicionam o access token às
requisições autenticadas.
- Refresh token: permite renovar o access token.
- Logout: remove os tokens armazenados.

Caso a renovação da sessão falhe, o usuário é redirecionado
para a página de login.

O armazenamento de tokens em localStorage e sessionStorage
permite acesso por JavaScript e pode expor os tokens em caso
de XSS. A revisão dessa estratégia, incluindo a avaliação de
cookies HttpOnly, Secure e SameSite em conjunto com o backend,
permanece como melhoria futura.

## 📜 Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm ci` | Instala as dependências do lockfile |
| `npm install` | Instala as dependências |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm start` | Atalho para iniciar o Vite |
| `npm run build` | Gera o build de produção |
| `npm run preview` | Visualiza localmente o build |
| `npm audit` | Verifica vulnerabilidades nas dependências |

## 📦 Build de produção

Para gerar a versão de produção:

```bash
npm run build
```

Os arquivos serão disponibilizados no diretório:

```
dist/
```

Para visualizar localmente o build gerado:

```bash
npm run preview
```

O servidor de preview é destinado à validação local,
não à hospedagem definitiva em produção.

## 🔄 Migração para Vite

O projeto foi inicialmente desenvolvido utilizando
Create React App (CRA).

Durante sua evolução, foi realizada a migração para o Vite,
com o objetivo de modernizar o ambiente de desenvolvimento
e reduzir as dependências desnecessárias.

### Alterações realizadas

- Remoção do react-scripts.
- Instalação do Vite e do plugin React.
- Configuração do vite.config.js.
- Movimentação do index.html para a raiz do projeto.
- Renomeação dos componentes React para JSX.
- Atualização dos scripts npm.
- Migração das variáveis de ambiente.
- Atualização das dependências.
- Validação do build de produção.
- Verificações manuais após a migração.

## 🛡️ Auditoria de segurança

Durante a modernização do projeto, foram realizadas
auditorias das dependências utilizando o npm audit.

### Evolução das vulnerabilidades reportadas

| Etapa | Vulnerabilidades |
| --- | --- |
| Configuração inicial com CRA | 58 |
| Atualização das dependências | 41 |
| Migração para Vite | 0 |

```mermaid
xychart-beta
    title "Evolucao da auditoria npm"
    x-axis ["Inicial", "Atualizacao", "Vite"]
    y-axis "Vulnerabilidades" 0 --> 60
    bar [58, 41, 0]
```

Resultado da auditoria realizada em 26/12/2026:

```
found 0 vulnerabilities
```

Redução de 100% na quantidade de vulnerabilidades
reportadas pelo npm audit entre a auditoria inicial
e a auditoria realizada após a migração.

### Verificação de segredos

Auditoria realizada em 28/12/2026 com Gitleaks 8.30.1.

| Verificação | Resultado |
| --- | --- |
| Commits analisados | 19 |
| Segredos detectados no histórico Git analisado | 0 |
| Segredos detectados nos arquivos locais analisados | 0 |
| Proteção dos arquivos .env, .env.local e .env.production | Confirmada |
| Credenciais reais no .env.example | Nenhuma |
| Arquivos sensíveis identificados na busca por extensões selecionadas no histórico | Nenhum |

Comandos utilizados:

```bash
gitleaks git --redact=100 --verbose .
gitleaks dir --redact=100 --verbose .
```

A busca por arquivos sensíveis foi limitada aos nomes e extensões
verificados. Os resultados não garantem a ausência de todos os segredos.

> O resultado do npm audit representa as vulnerabilidades conhecidas
reportadas pela ferramenta na data da auditoria.
Não garante a ausência de falhas de segurança na aplicação.
>

## ⚡ Resultados da migração

| Indicador | Resultado |
| --- | --- |
| Ferramenta de build | Vite 8.4.6 |
| Build de produção | 512 ms |
| Inicialização do servidor | 586 ms |
| Módulos transformados no build | 116 |
| Vulnerabilidades reportadas | 0 |
| Verificações manuais | 12 de 12 concluídas |

Os tempos apresentados foram registrados no ambiente
local de desenvolvimento e podem variar conforme o
hardware e as condições de execução.

## 🧪 Validação funcional

Após a migração para o Vite, foram realizadas as
seguintes verificações manuais:

- [x]  Build de produção.
- [x]  Inicialização do Vite.
- [x]  Acesso ao dashboard.
- [x]  Renderização dos gráficos de usuários.
- [x]  Auditoria npm sem vulnerabilidades reportadas.
- [x]  Alternância entre tema claro e escuro.
- [x]  Listagem de usuários.
- [x]  Cadastro e edição de projetos.
- [x]  Cadastro e edição de tarefas.
- [x]  Exclusão de registros de teste.
- [x]  Acesso pelo celular.
- [x]  Logout e novo login.

Os testes automatizados do front-end ainda serão
implementados em uma etapa futura. A renovação automática
do access token foi implementada, mas ainda não foi validada
em um cenário específico de expiração do token.

## 📸 Screenshots

As capturas utilizam dados fictícios para demonstração da aplicação.

### 🔐 Tela de login

Tela de login

![Tela de login](docs/screenshots/login.webp)

Tela de login

### 📊 Dashboard — Tema claro

Dashboard claro

![Dashboard claro](docs/screenshots/dashboard-light.webp)

Dashboard claro

### 🌙 Dashboard — Tema escuro

Dashboard escuro

![Dashboard escuro](docs/screenshots/dashboard-dark.webp)

Dashboard escuro

### 👥 Gerenciamento de usuários

Usuários

![Usuários](docs/screenshots/usuarios.webp)

Usuários

### 📁 Gerenciamento de projetos

Projetos

![Projetos](docs/screenshots/projetos.webp)

Projetos

### 📋 Gerenciamento de tarefas

Tarefas

![Tarefas](docs/screenshots/tarefas.webp)

Tarefas

### 🗑️ Confirmação de exclusão

Confirmação de exclusão

![Confirmação de exclusão](docs/screenshots/confirmacao-exclusao.webp)

Confirmação de exclusão

## 📚 Conceitos aplicados

- Desenvolvimento baseado em componentes.
- Componentização e reutilização de código.
- React Hooks.
- Gerenciamento de estado.
- Consumo de API REST.
- Requisições HTTP assíncronas.
- Interceptors do Axios.
- Autenticação JWT.
- Proteção de rotas.
- Tratamento de erros.
- Responsividade.
- Variáveis de ambiente.
- Versionamento com Git.
- Conventional Commits.
- Auditoria de dependências.

## 📈 Status do projeto

- [x]  Desenvolvimento da interface.
- [x]  Integração com API REST.
- [x]  Autenticação JWT.
- [x]  Gerenciamento de usuários.
- [x]  Gerenciamento de projetos.
- [x]  Gerenciamento de tarefas.
- [x]  Dashboard com gráficos.
- [x]  Tema claro e escuro.
- [x]  Migração para Vite.
- [x]  Build de produção.
- [x]  Validação funcional manual.
- [x]  Auditoria de dependências npm.
- [x]  Documentação visual com screenshots.
- [x]  Verificação de segredos com Gitleaks.
- [x]  Verificação de arquivos sensíveis no histórico Git.
- [ ]  Validação específica da renovação automática do access token.
- [ ]  Testes automatizados com Vitest.
- [ ]  Otimização adicional das imagens e recursos da aplicação.
- [ ]  Lazy Loading e Code Splitting.
- [ ]  Configuração independente do ESLint.
- [ ]  Revisão aprofundada de segurança.
- [ ]  Revisão da estratégia de armazenamento dos tokens.
- [ ]  Integração contínua e entrega contínua (CI/CD).
- [ ]  Deploy em ambiente de produção.

## 👨‍💻 Autor

**Willams Ramos**

Graduado em Análise e Desenvolvimento de Sistemas.

Desenvolvedor de Software com foco em desenvolvimento
Back-end utilizando Java e Spring Boot.

[GitHub](https://img.shields.io/badge/GitHub-WillamsRamos-181717?style=for-the-badge&logo=github)

## 🤝 Agradecimentos

Agradecimento especial ao professor Alexandre Júnior
pelo apoio e orientação durante o desenvolvimento
do projeto.

---

Projeto desenvolvido para fins educacionais, aprimoramento
profissional e composição de portfólio. Não é destinado ao uso
em produção com dados reais sem melhorias adicionais de segurança.