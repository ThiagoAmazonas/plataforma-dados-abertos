# Arquitetura proposta

## Visão inicial

Uma aplicação modular monolítica no início, com módulos isolados por responsabilidade e trabalhadores independentes para ingestão.

## Componentes

### Frontend

- React com Vite ou Next.js;
- Next.js será preferido apenas se SEO e páginas públicas exigirem SSR;
- componentes acessíveis;
- filtros por tema, órgão, UF e período;
- visualizações sem dependência de dados ainda não validados.

### API

- Node.js com TypeScript;
- REST versionada;
- OpenAPI;
- autenticação para recursos privados;
- limites de uso.

### Ingestão

- adaptador por fonte;
- Go como opção para processamento intensivo ou arquivos grandes;
- reexecução idempotente;
- fila opcional após um fluxo síncrono demonstrar necessidade.

### Dados

- PostgreSQL como fonte estrutural principal;
- Object Storage compatível com S3 para arquivos originais;
- Redis somente após cache medido como necessário;
- Elasticsearch/OpenSearch somente após carga ou busca justificar.

### Operação

- Docker;
- Docker Compose no ambiente inicial;
- CI/CD;
- backups;
- logs estruturados;
- métricas e alertas;
- Terraform ou alternativa equivalente;
- Kubernetes somente após justificativa operacional.

## Pipeline

```text
Catálogo -> Download -> Arquivo bruto -> Validação ->
Normalização -> PostgreSQL -> Publicação -> Observabilidade
```

## Modelo mínimo

- `dataset`;
- `source`;
- `dataset_source`;
- `geography`;
- `observation`;
- `ingestion_run`;
- `quality_check`;
- `dataset_version`.

## Contrato mínimo da observação

- identificador da fonte;
- versão da carga;
- período;
- UF;
- código IBGE municipal;
- indicador ou fato;
- unidade;
- data de observação;
- data de ingestão;
- qualidade;
- origem;
- licença.
