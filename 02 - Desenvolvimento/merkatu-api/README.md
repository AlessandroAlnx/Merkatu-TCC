# Merkatu API

API NestJS para cadastro e listagem de lojas, com PostgreSQL.

## Preparar o banco

1. Crie um banco PostgreSQL chamado `merkatu`.
2. Nesta pasta, instale as dependências e crie seu arquivo local de configuração:

```powershell
npm.cmd install
Copy-Item .env.example .env
```

3. Edite `.env` com o usuário e a senha do seu PostgreSQL. `DB_SYNCHRONIZE=true` cria as tabelas automaticamente para desenvolvimento local; não use essa opção em produção.

O primeiro início cadastra seis lojas de demonstração se o banco ainda estiver vazio. Esses registros não representam leituras reais.

## Executar

Em um terminal, dentro desta pasta:

```powershell
npm.cmd run start:dev
```

A API fica em `http://localhost:3001`. A rota `GET /api/health` verifica se ela está ativa.

Em outro terminal, inicie o painel:

```powershell
Set-Location ..\merkatu-app
npm.cmd run dev
```

O Vite encaminha as chamadas `/api` para a API local.

## Rotas iniciais

- `GET /api/stores`: lista as lojas.
- `POST /api/stores`: cadastra uma loja com nome, condomínio, cidade e UF.

## Validar

```powershell
npm.cmd run build
npm.cmd test
npm.cmd run test:e2e
```
