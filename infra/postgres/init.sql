CREATE TABLE IF NOT EXISTS geography (
  ibge_code VARCHAR(7) PRIMARY KEY,
  uf CHAR(2) NOT NULL,
  name VARCHAR(120) NOT NULL
);

CREATE TABLE IF NOT EXISTS source (
  id VARCHAR(80) PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  organization VARCHAR(160) NOT NULL,
  url TEXT NOT NULL,
  license TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'planejado'
);

CREATE TABLE IF NOT EXISTS dataset (
  id VARCHAR(80) PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  area VARCHAR(40) NOT NULL,
  description TEXT NOT NULL,
  update_frequency VARCHAR(80) NOT NULL,
  formats TEXT[] NOT NULL,
  source_id VARCHAR(80) NOT NULL REFERENCES source(id)
);

CREATE TABLE IF NOT EXISTS observation (
  id BIGSERIAL PRIMARY KEY,
  dataset_id VARCHAR(80) NOT NULL REFERENCES dataset(id),
  geography_code VARCHAR(7) NOT NULL REFERENCES geography(ibge_code),
  period VARCHAR(20) NOT NULL,
  indicator VARCHAR(120) NOT NULL,
  value NUMERIC NOT NULL,
  unit VARCHAR(40) NOT NULL,
  observed_at DATE,
  ingested_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO geography (ibge_code, uf, name) VALUES
  ('3550308', 'SP', 'São Paulo'),
  ('3304557', 'RJ', 'Rio de Janeiro'),
  ('2304400', 'CE', 'Fortaleza')
ON CONFLICT (ibge_code) DO NOTHING;

INSERT INTO source (id, name, organization, url, license, status) VALUES
  ('tse', 'Dados eleitorais', 'Tribunal Superior Eleitoral', 'https://dadosabertos.tse.jus.br', 'A confirmar', 'planejado'),
  ('inep', 'Dados educacionais', 'Instituto Nacional de Estudos e Pesquisas Educacionais', 'https://www.gov.br/inep', 'A confirmar', 'planejado'),
  ('inpe', 'Dados ambientais', 'Instituto Nacional de Pesquisas Espaciais', 'https://www.gov.br/inpe', 'A confirmar', 'planejado')
ON CONFLICT (id) DO NOTHING;

INSERT INTO dataset (id, title, area, description, update_frequency, formats, source_id) VALUES
  ('eleicoes-agregados', 'Agregados eleitorais', 'eleicoes', 'Conjunto planejado para resultados eleitorais agregados por território.', 'Por eleição', ARRAY['CSV'], 'tse'),
  ('educacao-indicadores', 'Indicadores educacionais', 'educacao', 'Conjunto planejado para indicadores municipais de educação.', 'Anual ou por pesquisa', ARRAY['CSV', 'Excel'], 'inep'),
  ('ambiente-series', 'Séries ambientais', 'meio-ambiente', 'Conjunto planejado para séries ambientais por território.', 'A confirmar', ARRAY['CSV', 'GeoJSON', 'API'], 'inpe')
ON CONFLICT (id) DO NOTHING;
