# Levantamento inicial de requisitos

## Requisitos funcionais

| ID | Requisito | Prioridade |
|---|---|---|
| RF01 | Permitir autenticação de usuários administrativos. | Alta |
| RF02 | Permitir recuperação segura de acesso. | Média |
| RF03 | Permitir o cadastro e a edição de lojas. | Alta |
| RF04 | Permitir consultar lojas em uma área pública. | Alta |
| RF05 | Exibir informações gerais e localização das lojas. | Alta |
| RF06 | Permitir cadastrar usuários administrativos. | Média |
| RF07 | Permitir definir níveis de acesso dos usuários. | Alta |
| RF08 | Permitir cadastrar dispositivos vinculados a lojas. | Alta |
| RF09 | Permitir registrar leituras de temperatura e energia. | Alta |
| RF10 | Permitir consultar a última comunicação de cada dispositivo. | Alta |
| RF11 | Permitir consultar o estado de conectividade. | Alta |
| RF12 | Permitir registrar alertas operacionais. | Alta |
| RF13 | Permitir identificar alertas pendentes e resolvidos. | Alta |
| RF14 | Permitir consultar o histórico de medições. | Alta |
| RF15 | Permitir receber dados simulados até que existam sensores reais. | Média |
| RF16 | Permitir registrar atividades administrativas. | Média |
| RF17 | Permitir integração oficial com o SAC Varejo. | Média |
| RF18 | Permitir o cadastro de sistemas de acesso e pagamento. | Média |
| RF19 | Permitir localizar lojas por meio de mapa ou link externo. | Média |
| RF20 | Permitir filtrar lojas por estado operacional. | Média |

## Requisitos não funcionais

| ID | Requisito | Prioridade |
|---|---|---|
| RNF01 | Utilizar HTTPS em ambiente de produção. | Alta |
| RNF02 | Proteger credenciais e dados administrativos. | Alta |
| RNF03 | Utilizar autenticação e autorização no servidor. | Alta |
| RNF04 | Registrar erros e eventos relevantes. | Alta |
| RNF05 | Garantir interface responsiva. | Alta |
| RNF06 | Permitir acesso simultâneo de múltiplos usuários. | Média |
| RNF07 | Suportar a expansão de aproximadamente 10 a 50 lojas. | Alta |
| RNF08 | Validar dados recebidos pela API e pelo painel. | Alta |
| RNF09 | Utilizar banco de dados relacional. | Alta |
| RNF10 | Disponibilizar o sistema por meio de hospedagem em nuvem. | Alta |
| RNF11 | Manter histórico de medições e operações. | Alta |
| RNF12 | Fazer validações de desempenho e confiabilidade. | Média |

## Personas iniciais

### Administrador operacional

Responsável por acompanhar todas as lojas, analisar alertas e verificar a situação dos equipamentos.

### Operador da loja

Responsável por acompanhar os equipamentos e registros relacionados à unidade sob sua responsabilidade.

### Visitante público

Pessoa que consulta a localização e informações gerais das lojas.

## Fluxos principais

### Monitoramento de loja

1. O usuário acessa o painel administrativo.
2. O sistema autentica o usuário.
3. O usuário seleciona uma loja.
4. O sistema apresenta equipamentos, última comunicação, medições e alertas.
5. O usuário verifica a situação e registra uma atividade, se necessário.

### Identificação de alerta

1. O sistema recebe uma medição ou atualiza o estado de um dispositivo.
2. A plataforma verifica limites ou condições configuradas.
3. Um alerta é registrado.
4. O painel apresenta o alerta.
5. A equipe verifica e resolve ou documenta o atendimento.

### Consulta pública

1. O visitante abre a área pública.
2. O sistema apresenta as lojas disponíveis.
3. O visitante consulta informações gerais e localização.
4. A aplicação redireciona para recurso externo de mapa, quando utilizado.
