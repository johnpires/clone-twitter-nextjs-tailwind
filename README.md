# Clone do Twitter/X: Interface Completa com Next.js + Tailwind

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?style=flat-square&logo=tailwind-css)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2d3748?style=flat-square&logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?style=flat-square&logo=postgresql)

Clone completo do Twitter/X construído com Next.js 14, Tailwind CSS, TypeScript, NextAuth.js e Prisma. Projeto prático do curso **Clone do Twitter/X: Interface Completa com Next.js + Tailwind** na plataforma DestinoDev.

🔗 **Curso completo:** https://destinodev.com/cursos/clone-twitter-nextjs-tailwind

---

## 📋 Funcionalidades

- 🐦 **Feed de tweets** com scroll infinito (Intersection Observer)
- ✏️ **Criação de tweets** com contador de 280 caracteres
- ❤️ **Sistema de likes** com Optimistic UI
- 🔁 **Retweets e citações**
- 💬 **Comentários e threads** aninhadas
- 👤 **Perfil de usuário** com bio e estatísticas
- 👥 **Follow/Unfollow** com atualização do feed
- 🔐 **Autenticação completa** com NextAuth.js v5
- 📱 **Design responsivo** fiel ao Twitter/X
- 🚀 **Deploy na Vercel** com CI/CD automático

---

## 🛠 Tecnologias

| Camada | Tecnologias |
|--------|-------------|
| Framework | Next.js 14 (App Router) |
| Linguagem | TypeScript |
| Estilização | Tailwind CSS v3 |
| Autenticação | NextAuth.js v5 |
| Estado do servidor | TanStack Query v5 |
| ORM | Prisma |
| Banco de dados | PostgreSQL (Neon) |
| Validação | Zod |
| Ícones | Lucide React |
| Deploy | Vercel |

---

## 📦 Pré-requisitos

- Node.js 18.17+ ou 20+
- npm 9+
- Git
- Conta no [Neon](https://neon.tech) (banco PostgreSQL gratuito)
- Conta na [Vercel](https://vercel.com) (deploy gratuito)

---

## 🚀 Instalação e Execução

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/clone-twitter-nextjs-tailwind.git
cd clone-twitter-nextjs-tailwind/frontend
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas credenciais:

```env
DATABASE_URL="postgresql://user:password@host.neon.tech/neondb?sslmode=require"
NEXTAUTH_SECRET="gere-com-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000"
```

Gere o NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```

### 4. Configure o banco de dados

```bash
# Executar migrations
npx prisma migrate dev --name init

# (Opcional) Visualizar o banco
npx prisma studio
```

### 5. Execute o servidor de desenvolvimento

```bash
npm run dev
```

Acesse **http://localhost:3000** e crie sua conta!

---

## 📁 Estrutura do Projeto

```
frontend/
├── src/
│   ├── app/
│   │   ├── (auth)/           # Páginas públicas (login, register)
│   │   ├── (main)/           # Páginas autenticadas (feed, perfil, thread)
│   │   └── api/              # API Routes (tweets, auth, users)
│   ├── components/
│   │   ├── layout/           # Sidebar, RightSidebar, MobileNav
│   │   ├── tweet/            # TweetCard, TweetForm, TweetActions
│   │   ├── user/             # UserAvatar, FollowButton, ProfileHeader
│   │   └── ui/               # Button, Spinner, Modal
│   ├── hooks/                # React Query hooks
│   ├── lib/                  # auth, prisma, api, utils
│   └── types/                # TypeScript types
├── prisma/
│   └── schema.prisma         # Modelos do banco de dados
├── .env.example
└── package.json
```

---

## 🌍 Variáveis de Ambiente

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@host/db` |
| `NEXTAUTH_SECRET` | Chave secreta do NextAuth | `openssl rand -base64 32` |
| `NEXTAUTH_URL` | URL da aplicação | `http://localhost:3000` |

---

## 🚀 Deploy na Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

Configure as variáveis de ambiente no painel da Vercel antes do deploy.

Após o deploy, execute as migrations:
```bash
DATABASE_URL=sua-url-neon npx prisma migrate deploy
```

---

## 📚 Curso completo

Aprenda a construir este projeto do zero, aula por aula:

**🔗 https://destinodev.com/cursos/clone-twitter-nextjs-tailwind**

O curso inclui:
- 6 módulos com 22 aulas detalhadas
- Código explicado linha por linha
- Dicas de boas práticas e performance
- Suporte da comunidade DestinoDev

---

## 📄 Licença

MIT © DestinoDev
