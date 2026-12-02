# Plano do projeto

## Problema

Os dados federais estão distribuídos entre órgãos e catálogos, frequentemente em formatos, periodicidades e unidades territoriais diferentes. Isso dificulta comparar informações e exige preparação manual antes de responder perguntas simples.

## Proposta

Criar um portal único que ofereça:

- catálogo pesquisável;
- metadados padronizados;
- proveniência até a fonte;
- ingestão reexecutável;
- normalização territorial;
- indicadores de qualidade e atualização;
- visualizações acessíveis;
- API REST;
- exportações;
- documentação das limitações das correlações.

## MVP

O MVP terá uma fonte piloto por domínio:

- TSE para dados eleitorais;
- INEP para dados educacionais;
- uma fonte ambiental a escolher entre IBAMA, INPE ou INMET.

O MVP deverá permitir responder uma pergunta territorial válida sobre pelo menos duas fontes, sem afirmar causalidade.

## Fora do MVP

- Kubernetes;
- Elasticsearch/OpenSearch como requisito;
- GraphQL;
- cobrança;
- microsserviços;
- ingestão arbitrária pelo usuário;
- análises estatísticas avançadas sem validação.

## Princípios

1. Dados brutos são preservados.
2. Cada transformação é reproduzível e versionada.
3. Códigos IBGE são preferidos a nomes de municípios.
4. Metadados são publicados junto com os dados.
5. Qualidade e atraso são visíveis.
6. Correlações apresentam limitações e não causalidade.
7. Valor comercial só será desenvolvido após demanda comprovada.
