import { mensajeAmable } from '@/lib/farm-errors';
import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

type OAuthApi = {
  getAuthorizationDetails: (id: string) => Promise<{ data: any; error: { message: string } | null }>;
  approveAuthorization: (id: string) => Promise<{ data: any; error: { message: string } | null }>;
  denyAuthorization: (id: string) => Promise<{ data: any; error: { message: string } | null }>;
};
const oauth = () => (supabase.auth as unknown as { oauth: OAuthApi }).oauth;

export const Route = createFileRoute("/.lovable/oauth/consent")({
  ssr: false,
  head: () => ({ meta: [{ title: "Conectar asistente — Finca Cafetera" }, { name: "description", content: "Autoriza a un asistente a consultar tu finca." }, { property: "og:title", content: "Conectar asistente — Finca Cafetera" }, { property: "og:description", content: "Autoriza a un asistente a consultar tu finca." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  validateSearch: (s: Record<string, unknown>) => ({
    authorization_id: typeof s["authorization_id"] === "string" ? s["authorization_id"] : "",
  }),
  beforeLoad: async ({ search, location }) => {
    if (!search.authorization_id) throw new Error("Falta el identificador de autorización.");
    const { data } = await supabase.auth.getSession();
    if (!data.session) throw redirect({ to: "/auth", search: { next: location.pathname + location.searchStr } });
  },
  loader: async ({ location }) => {
    const id = new URLSearchParams(location.search).get("authorization_id");
    if (!id) throw new Error("Falta la autorización. Abre de nuevo el enlace del asistente.");
    const { data, error } = await oauth().getAuthorizationDetails(id);
    if (error) throw new Error("La solicitud venció o no es válida.");
    const immediate = data?.redirect_url ?? data?.redirect_to;
    if (immediate && !data?.client) throw redirect({ href: immediate });
    const { data: u } = await supabase.auth.getUser();
    return { details: data, email: u.user?.email ?? "" };
  },
  component: Consent,
  errorComponent: ({ error }) => (
    <main className="mx-auto max-w-md px-4 py-12"><h1 className="font-serif text-2xl font-bold">No se pudo cargar la autorización</h1><p className="mt-2 text-sm text-muted-foreground">{mensajeAmable(error)}</p></main>
  ),
});

function Consent() {
  const { details, email } = Route.useLoaderData();
  const { authorization_id } = Route.useSearch();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const name = details?.client?.name ?? "Una aplicación";
  async function decide(approve: boolean) {
    setBusy(true); setError("");
    const { data, error } = approve ? await oauth().approveAuthorization(authorization_id) : await oauth().denyAuthorization(authorization_id);
    const target = data?.redirect_url ?? data?.redirect_to;
    if (error || !target) { setBusy(false); setError(approve ? "No se pudo aprobar. Inténtalo de nuevo." : "No se pudo cancelar. Inténtalo de nuevo."); return; }
    window.location.href = target;
  }
  return (
    <main className="min-h-screen bg-background px-4 py-12"><div className="mx-auto max-w-md space-y-4 rounded-lg border bg-card p-6">
      <h1 className="font-serif text-2xl font-bold">Conectar {name} a Finca Cafetera</h1>
      <p className="text-sm">Sesión: <strong>{email}</strong></p>
      <p className="text-sm">{name} podrá consultar tus fincas, lotes, ingresos, egresos y actividades como si fueras tú (solo lectura).</p>
      {details?.redirect_uri && <p className="break-all text-xs text-muted-foreground">Destino: {details.redirect_uri}</p>}
      {details?.scope && <p className="text-xs text-muted-foreground">Comparte tu perfil básico y correo.</p>}
      <p className="text-xs text-muted-foreground">Esto no salta los permisos de la app.</p>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <div className="flex gap-2"><Button disabled={busy} onClick={() => decide(true)}>Aprobar</Button><Button variant="outline" disabled={busy} onClick={() => decide(false)}>Cancelar conexión</Button></div>
    </div></main>
  );
}
