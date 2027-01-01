# Expense Management — Frontend

Telas de login e cadastro (Angular 22), integradas à Expense Management API.

## Requisitos

- Node.js 22.22.3+ ou 24.15+ (`node -v`)
- Backend rodando em `http://localhost:8080`

## Como rodar

No projeto do backend:

```powershell
docker compose up -d
.\mvnw.cmd spring-boot:run
```

Neste projeto:

```powershell
npm install
npm start
```

Acesse http://localhost:4200. Crie uma conta, clique em **Sair** e entre novamente: deve aparecer
**"Login efetuado com sucesso!"**.

Use a porta 4200: é a origem liberada no CORS do backend por padrão (`FRONTEND_URL`).

## Configuração da API

| Ambiente | Arquivo |
|---|---|
| Desenvolvimento | `src/environments/environment.development.ts` |
| Produção | `src/environments/environment.ts` (troque pelo domínio da Railway) |

### Testar em um celular na mesma rede

1. Em `environment.development.ts`, troque `localhost` pelo IP do computador (ex.: `192.168.0.10`).
2. Inicie o backend com `FRONTEND_URL=http://192.168.0.10:4200`.
3. Rode `npm start -- --host 0.0.0.0` e abra `http://192.168.0.10:4200` no celular.

## Estrutura

```text
src/app/
├── core/       # guards, interceptor (Bearer + refresh), serviços e modelos
├── shared/     # campo de senha
└── features/
    ├── auth/       # layout, login, cadastro, privacidade
    └── dashboard/  # tela provisória de confirmação
```

## Testes

```powershell
npm test -- --watch=false
```

## Pendências

- Recuperação de senha: falta a tela (o backend já tem os endpoints).
- Política de privacidade: falta o texto.
- Dashboard financeiro (Fase 4).
- `Dockerfile` e `nginx.conf` para o deploy.
- Os tokens ficam em `sessionStorage`: a sessão termina ao fechar a aba.
