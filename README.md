# Helpdesk API

API REST para gerenciamento de chamados (tickets) de suporte, construída com Node.js, TypeScript e Express.

## ✨ Funcionalidades

- Autenticação de usuários com JWT
- Senhas armazenadas com hash (bcrypt)
- Criação, listagem, atualização e encerramento de chamados
- Controle de acesso por perfil de usuário
- Persistência de dados via Prisma ORM

> Ajuste esta lista para refletir exatamente as rotas/módulos que você implementou.

## 🛠️ Tecnologias

- **Node.js** + **TypeScript**
- **Express 5** — framework HTTP
- **Prisma ORM** (com adapter libSQL) — acesso ao banco de dados
- **JWT (jsonwebtoken)** — autenticação
- **bcryptjs** — hash de senhas
- **CORS** — controle de acesso entre origens

## 🚀 Como executar localmente

```bash
# clone o repositório
git clone https://github.com/pedro-alm/helpdesk-api.git
cd helpdesk-api

# instale as dependências
npm install

# configure as variáveis de ambiente (crie um arquivo .env)
# DATABASE_URL=...
# JWT_SECRET=...

# rode as migrações do Prisma
npx prisma migrate dev

# inicie o servidor em modo desenvolvimento
npm run dev
```

## 📁 Estrutura do projeto

```
helpdesk-api/
├── prisma/       # schema e seed do banco de dados
├── src/          # código-fonte da API
├── package.json
└── prisma.config.ts
```

## 📄 Licença

Este projeto está sob a licença ISC.

---

Desenvolvido por [Pedro](https://github.com/pedro-alm) 🚀
