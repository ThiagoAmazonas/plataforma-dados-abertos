# Roadmap

## Fase 0 - Descoberta

- confirmar acesso ao dados.gov.br;
- inventariar licenças e formatos;
- entrevistar públicos potenciais;
- selecionar uma fonte por domínio;
- estimar volume, atualização e custo.

**Saída:** matrizes de fontes e decisão técnica documentada.

## Fase 1 - MVP

- criar catálogo inicial;
- implementar três adaptadores;
- preservar arquivos originais;
- normalizar territórios;
- publicar metadados e qualidade;
- disponibilizar API limitada;
- criar visualizações responsivas;
- automatizar CI/CD e backup.

**Saída:** usuário externo responde uma pergunta útil com atribuição e exportação.

## Fase 2 - Confiabilidade

- ampliar testes por fonte;
- adicionar snapshots históricos;
- adicionar alertas de atraso e quebra;
- produzir uma correlação validada;
- medir uso e falhas;
- realizar piloto externo.

**Saída:** operação reproduzível e hipótese de usuário validada.

## Fase 3 - Monetização

- testar cotas e autenticação;
- medir disposição a pagar;
- oferecer histórico, SLA ou integração em piloto;
- analisar renovação e suporte.

**Saída:** produto pago condicionado à demanda recorrente.

## Fase 4 - Escala

- avaliar busca dedicada;
- avaliar cache distribuído;
- avaliar filas e trabalhadores;
- avaliar banco gerenciado;
- considerar Kubernetes;
- considerar GraphQL por demanda real.

**Saída:** infraestrutura adicionada com base em métricas.
