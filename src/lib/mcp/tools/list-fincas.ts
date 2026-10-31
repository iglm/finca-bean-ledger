import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_fincas",
  title: "Listar fincas y lotes",
  description: "Lista las fincas y lotes de la cuenta del usuario (o del propietario si es mayordomo).",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async (_args, ctx) => {
    const sb = supabaseForUser(ctx);
    const [f, l] = await Promise.all([
      sb.from("fincas").select("id, nombre").limit(200),
      sb.from("lotes").select("id, nombre, finca_id").limit(500),
    ]);
    if (f.error || l.error) throw new ToolError("No se pudieron cargar las fincas.");
    const fincas = (f.data ?? []).map((x: { id: string; nombre: string | null }) => ({
      id: String(x.id),
      nombre: String(x.nombre ?? ""),
      lotes: (l.data ?? [])
        .filter((y: { finca_id: string | null }) => y.finca_id === x.id)
        .map((y: { id: string; nombre: string | null }) => ({ id: String(y.id), nombre: String(y.nombre ?? "") })),
    }));
    const text = fincas.length
      ? fincas.map((x) => `${x.nombre}: ${x.lotes.map((y) => y.nombre).join(", ") || "sin lotes"}`).join("\n")
      : "No hay fincas registradas.";
    return { content: [{ type: "text", text }], structuredContent: { fincas } };
  },
});
