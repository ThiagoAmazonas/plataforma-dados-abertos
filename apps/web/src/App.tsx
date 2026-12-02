import { useEffect, useState } from "react";

type Dataset = {
  id: string;
  title: string;
  area: "eleicoes" | "educacao" | "meio-ambiente";
  description: string;
  source_name: string;
  organization: string;
  source_status: "planejado" | "demonstrativo";
  update_frequency: string;
  formats: string[];
};

export const labels = {
  eleicoes: "Eleições",
  educacao: "Educação",
  "meio-ambiente": "Meio ambiente"
};

export default function App() {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [area, setArea] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const query = area ? `?area=${encodeURIComponent(area)}` : "";
    fetch(`/api/v1/datasets${query}`)
      .then(async (response) => {
        if (!response.ok) throw new Error("Não foi possível carregar o catálogo.");
        return response.json();
      })
      .then((body) => setDatasets(body.data))
      .catch((reason: Error) => setError(reason.message));
  }, [area]);

  return (
    <main>
      <header className="hero">
        <p className="eyebrow">Dados públicos federais</p>
        <h1>Dados abertos, mais fáceis de encontrar e comparar</h1>
        <p>Catálogo inicial com proveniência, qualidade e contexto territorial.</p>
      </header>

      <section>
        <div className="toolbar">
          <h2>Catálogo</h2>
          <label>
            Área
            <select value={area} onChange={(event) => setArea(event.target.value)}>
              <option value="">Todas</option>
              <option value="eleicoes">Eleições</option>
              <option value="educacao">Educação</option>
              <option value="meio-ambiente">Meio ambiente</option>
            </select>
          </label>
        </div>

        {error && <p role="alert">{error}</p>}

        <div className="grid">
          {datasets.map((dataset) => (
            <article className="card" key={dataset.id}>
              <span className="tag">{labels[dataset.area]}</span>
              <h3>{dataset.title}</h3>
              <p>{dataset.description}</p>
              <dl>
                <div><dt>Órgão</dt><dd>{dataset.organization}</dd></div>
                <div><dt>Atualização</dt><dd>{dataset.update_frequency}</dd></div>
                <div><dt>Formatos</dt><dd>{dataset.formats.join(", ")}</dd></div>
              </dl>
              <small>Status da fonte: {dataset.source_status}</small>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
