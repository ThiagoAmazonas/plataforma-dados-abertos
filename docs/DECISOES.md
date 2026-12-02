# Registro de decisões pendentes

## A decidir antes da implementação

| Decisão | Opção preferencial inicial | Critério |
|---|---|---|
| Frontend | React com Vite | menor custo inicial |
| Frontend com SSR | Next.js | necessário se SEO público exigir |
| API | Node.js + TypeScript | integração web e equipe full-stack |
| Processamento intenso | Go | somente após volume e benchmark |
| Dados estruturados | PostgreSQL | consistência e consultas relacionais |
| Busca dedicada | PostgreSQL | suficiente até exigir busca textual avançada |
| Cache | Redis | somente após medir consultas lentas |
| Object Storage | S3 compatível | arquivos brutos e exportações |
| Deploy inicial | VPS ou EC2 pequena | menor custo total testado |
| Orquestração | Docker Compose | suficiente antes de justificar Kubernetes |

Nenhuma decisão será fechada apenas por preferência técnica. O plano usará POCs, métricas e custos.
