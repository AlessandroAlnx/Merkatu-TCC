# MERKATU: Plataforma Web de Suporte Operacional às Lojas Autônomas

**Acadêmico:** Alessandro Zientara  
**Curso:** Bacharelado em Engenharia de Software  
**Instituição:** UGV – Centro Universitário  
**RA:** 2023220227

## Problema

As lojas autônomas da Merkatu possuem equipamentos e serviços fundamentais ao funcionamento da operação, como refrigeração, energia elétrica, internet, controle de acesso e sistemas de pagamento. À medida que a quantidade de unidades aumenta, torna-se mais difícil acompanhar manualmente o estado de todos os locais, identificar falhas e priorizar atendimentos.

## Objetivo geral

Desenvolver um site de suporte operacional para centralizar o acompanhamento de lojas autônomas, permitir a visualização das condições dos equipamentos e apoiar a equipe responsável pela operação por meio de um painel administrativo seguro e integrado a fontes autorizadas de dados.

## Objetivos específicos

- Levantar requisitos para o acompanhamento de 10 a 50 lojas.
- Modelar e implementar um banco de dados para lojas, usuários, dispositivos, medições e alertas.
- Desenvolver uma área pública com a localização e informações gerais das lojas.
- Criar um painel administrativo com autenticação e controle de permissões.
- Disponibilizar dados de temperatura, energia, conectividade e estado dos equipamentos.
- Registrar histórico de medições e alertas operacionais.
- Avaliar uma integração oficial com o SAC Varejo.
- Hospedar o sistema em ambiente de nuvem.
- Realizar testes de interface, segurança, confiabilidade e escalabilidade.

## Produto previsto

Uma aplicação web composta por:

1. área pública para consulta das lojas;
2. painel administrativo protegido;
3. cadastro e acompanhamento das lojas;
4. cadastro de usuários e dispositivos;
5. histórico de leituras;
6. registro e tratamento de alertas;
7. integração opcional por API ou webhook oficial;
8. registros de atividades administrativas.

## Tecnologias previstas

- Frontend: Next.js e TypeScript;
- Backend: NestJS;
- Banco de dados: PostgreSQL;
- Gerenciamento opcional do banco: Supabase;
- Hospedagem: ambiente de nuvem.

## Escopo mínimo

O escopo mínimo deve estar disponível ao final do desenvolvimento:

- autenticação de administradores;
- gerenciamento de lojas;
- gerenciamento de usuários;
- gerenciamento de dispositivos;
- recebimento ou cadastro de medições;
- visualização de última comunicação;
- geração de alertas;
- registro de atividades;
- área pública de lojas;
- hospedagem e testes básicos.

## Restrições

- Sensores reais dependem de avaliação técnica, aquisição e disponibilidade em loja piloto.
- Dados simulados podem ser utilizados durante o desenvolvimento.
- A integração com o SAC Varejo só poderá ocorrer por recursos oficiais e autorizados pelo fornecedor.
- Não será realizado acesso não autorizado aos sistemas do fornecedor.
- Prazos, dados pessoais e informações operacionais devem seguir as políticas da universidade e da empresa.
