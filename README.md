# Issue Finder to Noobs

Encontre issues open source no GitHub adequadas para iniciantes.

## Como rodar

### 1. Instale as dependências

```bash
npm run install:all
```

### 2. Configure o token do GitHub (opcional, mas recomendado)

```bash
cp server/.env.example server/.env
```

Edite `server/.env` e adicione seu GitHub Personal Access Token (PAT clássico, sem scopes necessários para dados públicos).

Sem token: 10 requests/minuto. Com token: 30 requests/minuto.

### 3. Inicie o projeto

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3001

## Stack

- **Frontend:** React 19 + Vite
- **Backend:** Node.js + Express
- **API:** GitHub REST API (search/issues)
- **Cache:** In-memory (Map, TTL 5 min)
- **Banco de dados:** Nenhum
