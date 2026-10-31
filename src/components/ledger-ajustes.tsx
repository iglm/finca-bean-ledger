import { mensajeAmable } from '@/lib/farm-errors';
import { useState, type FormEvent } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { input, btn, L, Section, descargarCsv, loteNombre, fechaVisible, useRecordActions } from './ledger-shared';
import { planReconcile } from '@/lib/farm-v2-reconcile';
import { saveConfig, invitarMiembro, quitarMiembro } from '@/lib/farm.functions';
import { farmQueryOptions } from '@/lib/farm-query';
import type { FarmData } from '@/lib/farm-records';
import { Printer } from 'lucide-react';
import { useGuestAccess } from './farm-access';
import { guestFarmQueryOptions, saveGuestConfig } from '@/lib/guest-farm';

export function Ajustes({ data }: { data: FarmData }) {
  const guest = useGuestAccess();
  const save = useServerFn(saveConfig);
  const queryClient = useQueryClient();
  const [f, setF] = useState({ tarifa_jornal: String(data.config.tarifa_jornal || ''), precio_arroba: String(data.config.precio_arroba || '') });
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const guardar = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true); setMsg('');
    try {
      const values = { tarifa_jornal: Number(f.tarifa_jornal) || 0, precio_arroba: Number(f.precio_arroba) || 0 };
      if (guest) saveGuestConfig(values);
      else await save({ data: values });
      await queryClient.invalidateQueries({ queryKey: guest ? guestFarmQueryOptions.queryKey : farmQueryOptions.queryKey });
      setMsg('Configuración guardada.');
    } catch { setMsg('No se pudo guardar. Inténtalo de nuevo.'); }
    finally { setBusy(false); }
  };

  return (
    <div className="space-y-6">
      <Section title="Valores de referencia">
        <form onSubmit={guardar} className="flex flex-wrap items-end gap-2">
          <L t="Tarifa estándar del jornal $"><input type="number" min="0" className={input} value={f.tarifa_jornal} onChange={(e) => setF({ ...f, tarifa_jornal: e.target.value })} /></L>
          <L t="Precio de venta por arroba $"><input type="number" min="0" className={input} value={f.precio_arroba} onChange={(e) => setF({ ...f, precio_arroba: e.target.value })} /></L>
          <Button type="submit" disabled={busy} className={btn}>{busy ? 'Guardando…' : 'Guardar'}</Button>
        </form>
        {msg && <p role="status" className="mt-2 text-sm text-muted-foreground">{msg}</p>}
        <p className="mt-2 text-xs text-muted-foreground">El precio por arroba se compara con tu costo de producción en el Resumen para saber si estás por encima del punto de equilibrio.</p>
      </Section>

      <Conciliar data={data} />

      {!guest && <Equipo data={data} />}

      <Section title="Exportar datos">
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => descargarCsv('movimientos.csv', ['Fecha', 'Tipo', 'Categoría', 'Descripción', 'Lote', 'Valor'], data.movs.map((m) => [fechaVisible(m.fecha), m.tipo, m.categoria, m.descripcion, loteNombre(data.lotes, m.lote_id), m.valor]))}>Movimientos (CSV)</Button>
          <Button variant="outline" onClick={() => descargarCsv('actividades.csv', ['Fecha', 'Actividad', 'Lote', 'Trabajadores', 'Jornales', 'Cantidad', 'Unidad', 'Costo'], data.acts.map((a) => [fechaVisible(a.fecha), a.actividad, a.lote, a.trabajadores, a.jornales, a.cantidad, a.unidad, a.costo]))}>Actividades (CSV)</Button>
          <Button variant="outline" onClick={() => descargarCsv('recoleccion.csv', ['Fecha', 'Recolector', 'Lote', 'Kilos', 'Tarifa', 'Total'], data.recoleccion.map((r) => [fechaVisible(r.fecha), data.recolectores.find((x) => x.id === r.recolector_id)?.nombre ?? '', loteNombre(data.lotes, r.lote_id), r.kilos, r.tarifa_kg, r.kilos * r.tarifa_kg]))}>Recolección (CSV)</Button>
          <Button variant="outline" onClick={() => descargarCsv('lluvias.csv', ['Fecha', 'mm', 'Lote'], data.lluvias.map((l) => [fechaVisible(l.fecha), l.mm, loteNombre(data.lotes, l.lote_id)]))}>Lluvias (CSV)</Button>
          <Button variant="outline" onClick={() => window.print()}><Printer />Imprimir resumen</Button>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Los archivos CSV se abren en Excel. Para imprimir, usa el Resumen con el filtro de mes que necesites.</p>
      </Section>
    </div>
  );
}

function Equipo({ data }: { data: FarmData }) {
  const invitar = useServerFn(invitarMiembro);
  const quitar = useServerFn(quitarMiembro);
  const queryClient = useQueryClient();
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const run = async (work: () => Promise<unknown>, ok: string) => {
    setBusy(true); setMsg('');
    try { await work(); await queryClient.invalidateQueries({ queryKey: farmQueryOptions.queryKey }); setMsg(ok); }
    catch (e) { setMsg(mensajeAmable(e)); }
    finally { setBusy(false); }
  };
  if (data.rol === 'mayordomo') return (
    <Section title="Tu rol en la finca">
      <p className="text-sm">Entraste como <strong>Mayordomo</strong> en la finca de tu propietario. Ves y registras sus mismos datos; solo el propietario puede eliminar registros.</p>
    </Section>
  );
  return (
    <Section title="Compartir la finca con un mayordomo">
      <p className="mb-3 text-sm">Eres el <strong>Propietario</strong>. Escribe el correo de tu mayordomo: cuando cree su cuenta o inicie sesión con ese correo, verá y podrá registrar los datos de esta finca. No podrá eliminar registros.</p>
      <form onSubmit={(e) => { e.preventDefault(); void run(async () => { await invitar({ data: { email } }); setEmail(''); }, 'Acceso compartido.'); }} className="flex flex-wrap items-end gap-2">
        <L t="Correo del mayordomo"><input type="email" required className={input} value={email} onChange={(e) => setEmail(e.target.value)} /></L>
        <Button type="submit" disabled={busy} className={btn}>Dar acceso</Button>
      </form>
      {msg && <p role="status" className="mt-2 text-sm text-muted-foreground">{msg}</p>}
      {data.miembros.length > 0 && (
        <ul className="mt-3 divide-y text-sm">
          {data.miembros.map((m) => (
            <li key={m.id} className="flex items-center justify-between gap-2 py-2">
              <span>{m.email} <span className="text-xs text-muted-foreground">{m.member_id ? '· activo' : '· esperando que inicie sesión'}</span></span>
              <Button variant="ghost" size="sm" className="text-destructive" disabled={busy} onClick={() => { if (confirm('¿Quitar el acceso de este mayordomo?')) void run(() => quitar({ data: { id: m.id } }), 'Acceso retirado.'); }}>Quitar acceso</Button>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

function Conciliar({ data }: { data: FarmData }) {
  const action = useRecordActions();
  const [msg, setMsg] = useState('');
  const plan = planReconcile(data);
  const conciliar = () => action.run(async () => {
    setMsg('');
    for (const r of plan.records) await action.add('registros_v2', r);
    setMsg(`Conciliados ${plan.records.length} registro(s).${plan.skipped ? ` ${plan.skipped} quedaron sin conciliar porque no tienen un lote ligado a una finca: edítalos y asígnales lote.` : ''}`);
  });
  return (
    <Section title="Conciliar registros anteriores">
      <p className="text-sm">Pasa las actividades (a labores), la planilla de recolección (a pases de cosecha) y los egresos (a gastos) al modelo nuevo para que el costo real sea uno solo. No duplica lo ya conciliado.</p>
      <p className="mt-2 text-sm text-muted-foreground">Por conciliar: {plan.records.length} · sin lote/finca: {plan.skipped}</p>
      <Button className="mt-3" disabled={action.busy || plan.records.length === 0} onClick={() => void conciliar()}>{action.busy ? 'Conciliando…' : 'Conciliar registros anteriores'}</Button>
      {(msg || action.error) && <p role="status" className="mt-2 text-sm">{action.error || msg}</p>}
    </Section>
  );
}
