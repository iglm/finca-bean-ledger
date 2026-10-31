import { useNavigate } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { farmQueryOptions } from "@/lib/farm-query";
import { Resumen } from "./ledger-resumen";
import { Dinero } from "./ledger-dinero";
import { Labores } from "./ledger-labores";
import { Lotes } from "./ledger-lotes";
import { Recoleccion } from "./ledger-recoleccion";
import { Calidad } from "./ledger-calidad";
import { Inventario } from "./ledger-inventario";
import { Ajustes } from "./ledger-ajustes";
import { LogOut, CloudOff, RefreshCw, Wifi, Plus, Trees } from "lucide-react";
import { useOfflineSync } from "./ledger-shared";
import { clearCache, currentUserId } from "@/lib/offline-queue";
import { useEffect, useState } from "react";
import { GuestAccessContext } from './farm-access';
import { guestFarmQueryOptions } from '@/lib/guest-farm';
import { V2Scope } from './ledger-v2-context';
import { V2Panel, BudgetComparison } from './ledger-v2-panel';
import { Parameters, LaborBudget, CashFlow, FlowerCalendar, RenewalPlan } from './ledger-v2-planning';
import { Sales, Expenses, HarvestPasses, LaborITEC } from './ledger-v2-operations';
import { BackupControls } from './ledger-backup';
import { Link } from '@tanstack/react-router';
import { useWebMCP } from 'use-webmcp-tool';
import { runWebMCPTool } from '@/lib/webmcp-telemetry';
import { LedgerAssistant } from './ledger-assistant';

const TABS = [
  ['panel', 'Panel'],
  ["lotes", "Fincas y lotes"],
  ['asistente', 'IA, informes y formatos'],
  ['presupuesto', 'Presupuesto de labores'],
  ['flujo', 'Flujo de caja'],
  ['floracion', 'Floración y calendario'],
  ['pases', 'Cosecha'],
  ['itec', 'Labores e ITEC'],
  ['gastos', 'Gastos'],
  ['ventas', 'Ventas'],
  ['comparativo', 'Presupuesto vs. Real'],
  ['renovacion', 'Renovación y expansión'],
  ["resumen", "Resumen histórico"],
  ["dinero", "Ingresos y egresos"],
  ["labores", "Actividades"],
  ["recoleccion", "Recolección"],
  ["calidad", "Calidad y cosecha"],
  ["inventario", "Inventario"],
  ["ajustes", "Ajustes"],
] as const;
type Tab = (typeof TABS)[number][0];

export function FarmLedger({ guest = false }: { guest?: boolean }) {
  return <GuestAccessContext.Provider value={guest}><LedgerContent guest={guest} /></GuestAccessContext.Provider>;
}

function LedgerContent({ guest }: { guest: boolean }) {
  const { data } = useSuspenseQuery(guest ? guestFarmQueryOptions : farmQueryOptions);
  const [tab, setTab] = useState<Tab>(data.fincas.length && data.lotes.length ? 'panel' : 'lotes');
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [signOutError, setSignOutError] = useState('');
  useEffect(() => { if (!guest) supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? '')); }, [guest]);
  const offline = useOfflineSync();
  useEffect(() => { const h = (e: Event) => { const t = (e as CustomEvent<string>).detail; if (TABS.some(([k]) => k === t)) { setTab(t as Tab); window.scrollTo({ top: 0 }); } }; window.addEventListener('finca-ir-tab', h); return () => window.removeEventListener('finca-ir-tab', h); }, []);
  useWebMCP({
    name: 'open_section',
    description: 'Abre una sección del libro de la finca. Secciones: ' + TABS.map(([k, l]) => `${k} (${l})`).join(', '),
    inputSchema: { type: 'object', properties: { section: { type: 'string', enum: TABS.map(([k]) => k), description: 'Clave de la sección.' } }, required: ['section'] },
    execute: ({ section }: { section: string }) => runWebMCPTool('open_section', () => {
      const found = TABS.find(([k]) => k === section);
      if (!found) throw new Error('Sección desconocida.');
      setTab(found[0]); window.scrollTo({ top: 0 });
      return `Abierta la sección ${found[1]}.`;
    }),
  });
  async function signOut() {
    if (guest) {
      await queryClient.cancelQueries({ queryKey: guestFarmQueryOptions.queryKey });
      queryClient.removeQueries({ queryKey: guestFarmQueryOptions.queryKey });
      await navigate({ to: '/auth', replace: true });
      return;
    }
    if (offline.pendientes > 0 && !confirm('Tienes cambios sin sincronizar. Se enviarán cuando vuelvas a iniciar sesión con conexión. ¿Cerrar sesión?')) return;
    const uid = await currentUserId(); if (uid) clearCache(uid);
    await queryClient.cancelQueries(); queryClient.clear();
    const { error } = await supabase.auth.signOut();
    if (error) { setSignOutError('No se pudo cerrar la sesión. Inténtalo de nuevo.'); return; }
    await navigate({ to: '/auth', replace: true });
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground print:hidden">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <p className="text-xs uppercase tracking-[0.3em] opacity-80">Libro de la finca</p>
          <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="font-serif text-3xl font-bold">Finca Cafetera</h1><div className="flex flex-wrap items-center gap-3"><span role="status" aria-live="polite" data-testid="estado-conexion" className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">{!offline.online?<><CloudOff className="size-3"/>Sin conexión · guardado en este dispositivo{offline.pendientes>0?` (${offline.pendientes})`:''}</>:offline.pendientes>0?<><RefreshCw className="size-3"/>Cambios pendientes de sincronizar ({offline.pendientes})</>:<><Wifi className="size-3"/>En línea</>}</span><span className="max-w-64 break-all text-sm">{guest ? 'Invitado' : email}</span><Button variant="secondary" onClick={signOut}><LogOut />{guest ? 'Salir de invitado' : 'Cerrar sesión'}</Button></div></div>{signOutError && <p role="alert">{signOutError}</p>}
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4">
          {TABS.map(([k, l]) => (
            <Button key={k} onClick={() => setTab(k)}
              className={`shrink-0 rounded-t-md px-4 py-2 text-sm font-medium ${tab === k ? "bg-background text-foreground" : "opacity-80 hover:opacity-100"}`}>
              {l}
            </Button>
          ))}
        </nav>
      </header>
      {guest && <div role="status" className="border-b bg-muted print:hidden"><p className="mx-auto max-w-6xl px-4 py-2 text-sm">Modo invitado · Registros solo en este dispositivo, sin copia en la nube. Si borras los datos del navegador, se perderán.</p></div>}
      {!guest && (!offline.online || offline.pendientes > 0 || offline.error) && (
        <div role="status" className="border-b bg-muted print:hidden">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-2 text-sm">
            {!offline.online && <span className="flex items-center gap-1 font-medium"><CloudOff className="size-4" />Sin conexión: los registros se guardan en este dispositivo.</span>}
            {offline.pendientes > 0 && <span>{offline.pendientes} cambio(s) pendiente(s) de sincronizar.</span>}
            {offline.online && offline.pendientes > 0 && <Button size="sm" variant="outline" disabled={offline.syncing} onClick={() => void offline.sync()}><RefreshCw />{offline.syncing ? 'Sincronizando…' : 'Sincronizar ahora'}</Button>}
            {offline.error && <span className="text-destructive">{offline.error}</span>}
          </div>
        </div>
      )}
      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b pb-4 print:hidden">
          <div className="flex items-center gap-2"><Trees className="size-5 text-primary"/><span className="font-semibold">{data.fincas.length} finca(s) · {data.lotes.length} lote(s)</span></div>
          <div className="flex flex-wrap gap-2"><Button onClick={() => { setTab('lotes'); requestAnimationFrame(() => document.getElementById('crear-finca')?.focus()); }}><Plus/>Crear finca</Button><Button variant="outline" disabled={!data.fincas.length} onClick={() => { setTab('lotes'); requestAnimationFrame(() => document.getElementById('crear-lote')?.focus()); }}><Plus/>Crear lote</Button></div>
        </div>
        <V2Scope data={data}>
        {tab === 'panel' && <V2Panel data={data} />}
        {tab === 'asistente' && <LedgerAssistant data={data} />}
        {tab === 'presupuesto' && <LaborBudget key={tab} data={data} />}
        {tab === 'flujo' && <CashFlow data={data} />}
        {tab === 'floracion' && <FlowerCalendar data={data} />}
        {tab === 'pases' && <HarvestPasses data={data} />}
        {tab === 'itec' && <LaborITEC data={data} />}
        {tab === 'gastos' && <Expenses data={data} />}
        {tab === 'ventas' && <Sales data={data} />}
        {tab === 'comparativo' && <BudgetComparison data={data} />}
        {tab === 'renovacion' && <RenewalPlan data={data} />}
        {tab === "resumen" && <Resumen data={data} />}
        {tab === "dinero" && <Dinero data={data} />}
        {tab === "labores" && <Labores data={data} />}
        {tab === "lotes" && <><Lotes data={data} /><Parameters data={data} /></>}
        {tab === "recoleccion" && <Recoleccion data={data} />}
        {tab === "calidad" && <Calidad data={data} />}
        {tab === "inventario" && <Inventario data={data} />}
        {tab === "ajustes" && <><Ajustes data={data} /><BackupControls data={data}/></>}
        </V2Scope>
        <footer className="mt-8 flex flex-wrap gap-4 border-t pt-4 text-sm print:hidden"><Link to="/ayuda">Ayuda y glosario</Link><Link to="/privacidad">Privacidad</Link><Link to="/terminos">Términos</Link></footer>
      </main>
    </div>
  );
}
