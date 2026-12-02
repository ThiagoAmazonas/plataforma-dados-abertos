import cors from "cors";
import express from "express";
import pg from "pg";
import openapi from "./openapi.json" with { type: "json" };

const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const app = express();

app.disable("x-powered-by");
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") ?? "*" }));
app.use(express.json({ limit: "1mb" }));

app.get("/health", async (_request, response) => {
  try {
    await pool.query("SELECT 1");
    response.json({ status: "ok", database: "ok" });
  } catch {
    response.status(503).json({ status: "degraded", database: "unavailable" });
  }
});

app.get("/openapi.json", (_request, response) => {
  response.json(openapi);
});

app.get("/api/v1/datasets", async (request, response, next) => {
  try {
    const area = typeof request.query.area === "string" ? request.query.area : null;
    const result = area
      ? await pool.query(
          `SELECT d.id, d.title, d.area, d.description, d.update_frequency,
                  d.formats, s.name AS source_name, s.organization, s.url,
                  s.license, s.status AS source_status
           FROM dataset d
           JOIN source s ON s.id = d.source_id
           WHERE d.area = $1
           ORDER BY d.title`,
          [area]
        )
      : await pool.query(
          `SELECT d.id, d.title, d.area, d.description, d.update_frequency,
                  d.formats, s.name AS source_name, s.organization, s.url,
                  s.license, s.status AS source_status
           FROM dataset d
           JOIN source s ON s.id = d.source_id
           ORDER BY d.title`
        );

    response.json({ data: result.rows, meta: { total: result.rowCount ?? 0 } });
  } catch (error) {
    next(error);
  }
});

app.get("/api/v1/datasets/export.csv", async (_request, response, next) => {
  try {
    const result = await pool.query(
      `SELECT d.id, d.title, d.area, d.description, d.update_frequency,
              d.formats, s.name AS source_name, s.organization, s.url,
              s.license, s.status AS source_status
       FROM dataset d
       JOIN source s ON s.id = d.source_id
       ORDER BY d.title`
    );
    const escape = (value: unknown) =>
      `"${String(value ?? "").replaceAll('"', '""')}"`;
    const header = [
      "id",
      "title",
      "area",
      "description",
      "update_frequency",
      "formats",
      "source_name",
      "organization",
      "url",
      "license",
      "source_status"
    ];
    const lines = [
      header.join(","),
      ...result.rows.map((row) =>
        header.map((field) => escape(row[field])).join(",")
      )
    ];
    response.setHeader("Content-Type", "text/csv; charset=utf-8");
    response.setHeader("Content-Disposition", 'attachment; filename="datasets.csv"');
    response.send(lines.join("\n"));
  } catch (error) {
    next(error);
  }
});

app.get("/api/v1/datasets/:id", async (request, response, next) => {
  try {
    const result = await pool.query(
      `SELECT d.id, d.title, d.area, d.description, d.update_frequency,
              d.formats, s.name AS source_name, s.organization, s.url,
              s.license, s.status AS source_status
       FROM dataset d
       JOIN source s ON s.id = d.source_id
       WHERE d.id = $1`,
      [request.params.id]
    );

    if (result.rowCount === 0) {
      response.status(404).json({ error: "Dataset not found" });
      return;
    }

    response.json({ data: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

app.get("/api/v1/datasets/:id/observations", async (request, response, next) => {
  try {
    const result = await pool.query(
      `SELECT o.period, g.uf, g.ibge_code, g.name AS municipality,
              o.indicator, o.value, o.unit, o.observed_at
       FROM observation o
       JOIN geography g ON g.ibge_code = o.geography_code
       WHERE o.dataset_id = $1
       ORDER BY o.period, g.uf, g.name`,
      [request.params.id]
    );
    response.json({ data: result.rows, meta: { total: result.rowCount ?? 0 } });
  } catch (error) {
    next(error);
  }
});

app.use((error: unknown, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
  console.error(error);
  response.status(500).json({ error: "Internal server error" });
});

const port = Number(process.env.PORT ?? 3001);
app.listen(port, "0.0.0.0", () => {
  console.log(`API listening on port ${port}`);
});

export { app, pool };
