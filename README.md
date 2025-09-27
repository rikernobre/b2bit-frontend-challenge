# B2Bit Frontend Challenge

## Funcionalidades

 - Autenticação do Usuário: Formulário para inserção de e-mail e senha com chamada para um endpoint de login.

 - Visualização de Perfil: Página protegida que só pode ser acessada após o login e exibe os dados do usuário obtidos via API.

 - Roteamento Protegido: Utiliza react-router-dom para gerenciar a navegação e proteger a rota de perfil, redirecionando usuários não autenticados para a página de login.

 - Persistência de Sessão: Utiliza o localStorage do navegador para armazenar o token de autenticação, mantendo o usuário logado entre sessões.

 - Sistema de Mocks: O projeto conta com um sistema de mocks que pode ser ativado via variáveis de ambiente (.env). Isso permite o desenvolvimento e teste da interface sem depender da disponibilidade de uma API real.

## Tecnologias Utilizadas

 - **Vite:** Build tool moderna e ultrarrápida para desenvolvimento frontend.

 - **React:** Biblioteca para construir interfaces de usuário.

 - **TypeScript:** Adiciona tipagem estática ao JavaScript, aumentando a segurança e a manutenibilidade do código.

 - **React Router DOM:** Para gerenciamento de rotas na aplicação.

 - **Axios:** Cliente HTTP para realizar as requisições à API de forma centralizada e com interceptadores.

 - **Tailwind CSS:** Framework de estilização utility-first para criar designs de forma rápida e consistente.

        clsx & tailwind-merge: Utilitários para combinar classes de forma inteligente e sem conflitos.

 - **CSS Modules / Inline Styles:** Utilizados para estilizações específicas de componentes quando necessário.

## Arquitetura do Projeto

 - **src/pages/:** Contém os componentes que representam as páginas completas da aplicação **(Login.tsx, Profile.tsx).**

 - **src/components/:** Contém componentes reutilizáveis que compõem as páginas **(LoginForm.tsx, ProfileCard.tsx).**

 - **src/services/:** Centraliza toda a comunicação com a API externa. O api.ts configura a instância do Axios, interceptadores e exporta as funções de chamada **(login, getProfile).**

 - **src/models/:** Define as interfaces **(types.ts)** e classes **(ProfileData.ts)** que modelam os dados da aplicação, garantindo a consistência da estrutura de dados.

 - **src/utils/:** Funções auxiliares e utilitárias usadas em diferentes partes do projeto.

## Como Executar o Projeto

Siga os passos abaixo para rodar a aplicação em seu ambiente local:

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/rikernobre/b2bit-frontend-challenge.git

2. **Acesse a Pasta do Projeto**
    ```bash
    cd b2bit-frontend-challenge

3. **Crie o arquivo de ambiente:** Crie um arquivo chamado .env na raiz do projeto
    ```bash
    VITE_USE_MOCKS=true

4. **Instale as Dependências**
    ```bash
    npm install

5. **Inicie o Servidor Local**
    ```bash
    npm run dev

6. **Abra no Navegador**

    -  Acesse: http://localhost:5173

7. **Credenciais para Teste:** Quando VITE_USE_MOCKS está definido como true, utilize as seguintes credenciais:

    - E-mail: cliente@youdrive.com
    - Senha: password