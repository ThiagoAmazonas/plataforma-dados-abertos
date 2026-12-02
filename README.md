# Plataforma de Dados Abertos

Portal web para integrar dados públicos federais de diferentes áreas, facilitar a consulta cidadã e permitir correlações territorialmente consistentes.

## Escopo planejado

- eleições;
- educação;
- meio ambiente;
- futuras áreas temáticas.

## Documentação

- [Plano do projeto](docs/PLANO.md)
- [Arquitetura proposta](docs/ARQUITETURA.md)
- [Roadmap](docs/ROADMAP.md)
- [Inventário de fontes](docs/FONTES.md)

## Execução local

```bash
npm install
npm test
npm run build
docker compose up --build
```

- Frontend: `http://localhost:5173`
- API: `http://localhost:3001`
- Saúde: `http://localhost:3001/health`

## Objetivo

O portal deverá preservar a origem de cada dado, normalizar campos compatíveis, indicar qualidade e atualização e publicar resultados sem sugerir causalidade em correlações.

Os dados públicos serão mantidos como acesso gratuito. Uma eventual oferta comercial deverá refletir conveniência e operação: histórico, SLA, suporte, alertas, integrações e exportações recorrentes.
