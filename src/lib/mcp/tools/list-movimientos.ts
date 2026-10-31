import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Usa AAAA-MM-DD");

export default defineTool({
  name: "list_movimientos",
  title: "Ingresos y egresos",
  description: "Lista ingresos y egresos en un rango de fechas con totales y balance.",
  inputSchema: {
    desde: date.optional().describe("Fecha inicial AAAA-MM-DD."),
    hasta: date.optional().describe("Fecha final AAAA-MM-DD."),
    limite: z.number().int().min(1).max(500).optional().describe("Máximo de registros (por defecto 100)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ desde, hasta, limite }, ctx) => {
    let q = supabaseForUser(ctx).from("movimientos").select("*").order("fecha", { ascending: false }).limit(limite ?? 100);
    if (desde) q = q.gte("fecha", desde);
    if (hasta) q = q.lte("fecha", hasta);
    const { data, error } = await q;
    if (error) throw new ToolError("No se pudieron cargar los movimientos.");
    const rows = (data ?? []).map((r: Record<string, unknown>) => ({
      id: String(r['id']),
      fecha: String(r['fecha'] ?? ""),
      tipo: String(r['tipo'] ?? ""),
      categoria: String(r['categoria'] ?? ""),
      descripcion: String(r['descripcion'] ?? ""),
      valor: Number(r['valor'] ?? 0),
    }));
    const ingresos = rows.filter((r) => r['tipo'] === "ingreso").reduce((a, r) => a + r.valor, 0);
    const egresos = rows.filter((r) => r['tipo'] !== "ingreso").reduce((a, r) => a + r.valor, 0);
    return {
      content: [{ type: "text", text: `${rows.length} movimientos. Ingresos $${ingresos}, egresos $${egresos}, balance $${ingresos - egresos}.` }],
      structuredContent: { movimientos: rows, ingresos, egresos, balance: ingresos - egresos },
    };
  },
});
