import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_actividades",
  title: "Actividades",
  description: "Lista las labores registradas (fecha, labor, jornales, cantidad, costo).",
  inputSchema: {
    limite: z.number().int().min(1).max(500).optional().describe("Máximo de registros (por defecto 100)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ limite }, ctx) => {
    const { data, error } = await supabaseForUser(ctx).from("actividades").select("*").order("fecha", { ascending: false }).limit(limite ?? 100);
    if (error) throw new ToolError("No se pudieron cargar las actividades.");
    const rows = (data ?? []).map((r: Record<string, unknown>) => ({
      id: String(r['id']),
      fecha: String(r['fecha'] ?? ""),
      labor: String(r['actividad'] ?? ""),
      jornales: Number(r['jornales'] ?? 0),
      cantidad: Number(r['cantidad'] ?? 0),
      costo: Number(r['costo'] ?? 0),
    }));
    return {
      content: [{ type: "text", text: rows.map((r) => `${r.fecha} ${r.labor}: ${r.jornales} jornales, $${r.costo}`).join("\n") || "Sin actividades." }],
      structuredContent: { actividades: rows },
    };
  },
});
