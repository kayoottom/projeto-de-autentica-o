# Nexus — Auth App

Projeto React + TypeScript com autenticação de usuários usando CSS Modules.

## 🚀 Como rodar

```bash
npm install
npm run dev
```

## 🗂️ Estrutura

```
src/
├── types/
│   └── auth.ts            # Interfaces TypeScript
├── context/
│   └── AuthContext.tsx    # Estado global de autenticação (Context API)
├── components/
│   └── PrivateRoute.tsx   # Proteção de rotas autenticadas
├── pages/
│   ├── Login.tsx          # Página de login
│   ├── Login.module.css
│   ├── Register.tsx       # Página de cadastro
│   ├── Register.module.css
│   ├── Dashboard.tsx      # Área logada
│   └── Dashboard.module.css
├── App.tsx                # Rotas (react-router-dom v6)
├── main.tsx               # Entry point
└── index.css              # Estilos globais + Google Fonts
```

## 🔧 Tecnologias

- **React 18** com Hooks
- **TypeScript** (strict mode)
- **React Router DOM v6**
- **CSS Modules**
- **Vite** (bundler)

## 💡 Funcionalidades

| Feature | Descrição |
|---|---|
| Cadastro | Validação de campos + senha confirmada |
| Login | Verificação de e-mail e senha |
| Logout | Limpa sessão e redireciona |
| PrivateRoute | Rota `/dashboard` protegida |
| Persistência | `localStorage` simula backend |
| Feedback | Loading spinner + mensagens de erro |

## 📝 Notas

- Os dados ficam no `localStorage` do navegador (sem backend real).
- Para um projeto em produção, substitua o `AuthContext` por chamadas a uma API REST com JWT.
