export type IngestionSource = {
  id: string;
  name: string;
  status: "planejado" | "validado";
};

export const ingestionSources: IngestionSource[] = [
  { id: "tse", name: "TSE", status: "planejado" },
  { id: "inep", name: "INEP", status: "planejado" },
  { id: "inpe", name: "INPE", status: "planejado" }
];

export function validateSource(source: IngestionSource): string[] {
  const errors: string[] = [];
  if (!source.id.trim()) errors.push("id é obrigatório");
  if (!source.name.trim()) errors.push("name é obrigatório");
  if (source.status !== "planejado" && source.status !== "validado") {
    errors.push("status inválido");
  }
  return errors;
}
