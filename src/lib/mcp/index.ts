import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listFincas from "./tools/list-fincas";
import listMovimientos from "./tools/list-movimientos";
import listActividades from "./tools/list-actividades";

const projectRef = import.meta.env["VITE_SUPABASE_PROJECT_ID"] ?? "project-ref-unset";

export default defineMcp({
  name: "finca-bean-ledger",
  title: "Finca Bean Ledger",
  version: "0.1.0",
  instructions: "Herramientas de solo lectura para consultar fincas, lotes, ingresos, egresos y actividades de la cuenta del usuario.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [listFincas, listMovimientos, listActividades],
});
