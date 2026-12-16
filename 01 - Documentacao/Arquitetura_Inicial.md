# Arquitetura inicial da solução

## Visão geral

```mermaid
flowchart LR
    V[Visitante] --> FE[Next.js + TypeScript]
    A[Equipe administrativa] --> FE
    FE --> API[NestJS API]
    API --> DB[(PostgreSQL)]
    G[Gateway / Dispositivos] --> API
    SAC[SAC Varejo - API oficial] --> API
    API --> SAC
```

## Camadas

### Frontend

- Área pública;
- painel administrativo;
- autenticação;
- listagem e filtros;
- telas de loja, dispositivo, medição e alerta;
- consumo da API protegida.

### Backend

- autenticação e autorização;
- validação de entradas;
- regras de alerta;
- cadastro de lojas e dispositivos;
- histórico de medições;
- registro de atividades;
- integração oficial com serviços externos.

### Banco de dados

- usuários;
- permissões;
- lojas;
- dispositivos;
- medições;
- alertas;
- atividades;
- eventualmente dados de integração.

## Entidades iniciais

```mermaid
erDiagram
    USER ||--o{ ACTIVITY_LOG : registra
    STORE ||--o{ DEVICE : possui
    DEVICE ||--o{ MEASUREMENT : gera
    DEVICE ||--o{ ALERT : pode_gerar
    STORE ||--o{ ALERT : relacionado_a

    USER {
        uuid id
        string name
        string email
        string role
    }

    STORE {
        uuid id
        string name
        string address
        decimal latitude
        decimal longitude
        string status
    }

    DEVICE {
        uuid id
        uuid store_id
        string type
        string name
        string status
        datetime last_communication
    }

    MEASUREMENT {
        uuid id
        uuid device_id
        string type
        decimal value
        string unit
        datetime measured_at
    }

    ALERT {
        uuid id
        uuid store_id
        uuid device_id
        string severity
        string description
        string status
        datetime created_at
    }

    ACTIVITY_LOG {
        uuid id
        uuid user_id
        string action
        string details
        datetime created_at
    }
```

## Ambiente de dados

O PostgreSQL pode ser hospedado diretamente ou gerenciado pelo Supabase. A integração com o Supabase não é obrigatória: a decisão deve considerar disponibilidade, custo, recursos necessários e autorização da instituição ou da empresa.

## Segurança inicial

- senhas devem ser armazenadas com hash seguro;
- tokens devem possuir tempo de validade;
- rotas administrativas devem validar autenticação e permissões;
- dados sensíveis não devem aparecer em logs;
- conexões externas devem ser realizadas por HTTPS;
- operações críticas devem ser registradas;
- integrações devem utilizar credenciais fora do código-fonte.
