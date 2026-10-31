import { useMemo, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { cop, hoy, input, btn, L, Section, useRecordActions, RowActions, descargarCsv, loteNombre, fechaVisible } from './ledger-shared';
import { presupuestoVsReal } from '@/lib/farm-calcs';
import type { FarmData, Mov } from '@/lib/farm-records';
import { Paperclip } from 'lucide-react';
import { useGuestAccess } from './farm-access';

const CAT_ING = ['Venta de café', 'Venta de pasilla', 'Otros cultivos', 'Otro'];
const CAT_EGR = ['Mano de obra', 'Fertilizantes', 'Insumos / agroquímicos', 'Transporte', 'Herramientas', 'Servicios', 'Fiado de insumos', 'Otro'];

const vacio = { fecha: hoy(), tipo: 'ingreso' as const, categoria: 'Venta de café', descripcion: '', valor: '', lote_id: '' };

export function Dinero({ data }: { data: FarmData }) {
  const guest = useGuestAccess();
  const { movs, lotes, cuentas, presupuestos } = data;
  const action = useRecordActions();
  const [f, setF] = useState<{ fecha: string; tipo: 'ingreso' | 'egreso'; categoria: string; descripcion: string; valor: string; lote_id: string }>(vacio);
  const [editId, setEditId] = useState<string | null>(null);
  const [archivo, setArchivo] = useState<File | null>(null);
  const [filtro, setFiltro] = useState({ desde: '', hasta: '', categoria: '', lote_id: '' });
  const cats = f.tipo === 'ingreso' ? CAT_ING : CAT_EGR;

  async function subirAdjunto(): Promise<string | null> {
    if (!archivo) return null;
    if (guest) throw new Error('Los comprobantes requieren una cuenta.');
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) throw new Error('Sesión no disponible.');
    const path = `${u.user.id}/${crypto.randomUUID()}-${archivo.name}`;
    const { error } = await supabase.storage.from('comprobantes').upload(path, archivo);
    if (error) throw new Error('No se pudo subir el comprobante.');
    return path;
  }

  async function verAdjunto(path: string) {
    const { data: url } = await supabase.storage.from('comprobantes').createSignedUrl(path, 120);
    if (url?.signedUrl) window.open(url.signedUrl, '_blank');
  }

  const guardar = async (e: FormEvent) => {
    e.preventDefault();
    const valor = Number(f.valor);
    if (!valor) return;
    await action.run(async () => {
      const adjunto_url = await subirAdjunto();
      const values = { fecha: f.fecha, tipo: f.tipo, categoria: f.categoria, descripcion: f.descripcion, valor, lote_id: f.lote_id || null, adjunto_url };
      if (editId) await action.update('movimientos', editId, values);
      else await action.add('movimientos', values);
      setF({ ...vacio, tipo: f.tipo, categoria: f.categoria }); setEditId(null); setArchivo(null);
    });
  };

  const editar = (m: Mov) => { setEditId(m.id); setF({ fecha: m.fecha, tipo: m.tipo, categoria: m.categoria, descripcion: m.descripcion, valor: String(m.valor), lote_id: m.lote_id ?? '' }); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const duplicar = (m: Mov) => action.run(async () => { await action.add('movimientos', { fecha: hoy(), tipo: m.tipo, categoria: m.categoria, descripcion: m.descripcion, valor: m.valor, lote_id: m.lote_id ?? null, adjunto_url: null }); });

  const filtrados = useMemo(() => movs.filter((m) =>
    (!filtro.desde || m.fecha >= filtro.desde) && (!filtro.hasta || m.fecha <= filtro.hasta) &&
    (!filtro.categoria || m.categoria === filtro.categoria) && (!filtro.lote_id || m.lote_id === filtro.lote_id)
  ), [movs, filtro]);

  return (
    <div className="space-y-6">
      {action.error && <p role="alert" className="text-sm text-destructive">{action.error}</p>}
      <form onSubmit={guardar} className="grid gap-3 rounded-lg border bg-card p-4 sm:grid-cols-3 lg:grid-cols-6">
        <select className={input} value={f.tipo} onChange={(e) => { const t = e.target.value as 'ingreso' | 'egreso'; setF({ ...f, tipo: t, categoria: t === 'ingreso' ? 'Venta de café' : 'Mano de obra' }); }}>
          <option value="ingreso">Ingreso</option><option value="egreso">Egreso</option>
        </select>
        <input type="date" className={input} value={f.fecha} onChange={(e) => setF({ ...f, fecha: e.target.value })} />
        <select className={input} value={f.categoria} onChange={(e) => setF({ ...f, categoria: e.target.value })}>{cats.map((c) => <option key={c}>{c}</option>)}</select>
        <input className={input} placeholder="Descripción" value={f.descripcion} onChange={(e) => setF({ ...f, descripcion: e.target.value })} />
        <input type="number" min="0" className={input} placeholder="Valor $" value={f.valor} onChange={(e) => setF({ ...f, valor: e.target.value })} />
        <select className={input} value={f.lote_id} onChange={(e) => setF({ ...f, lote_id: e.target.value })}>
          <option value="">Sin lote</option>{lotes.map((l) => <option key={l.id} value={l.id}>{l.nombre}</option>)}
        </select>
        {!guest && <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground sm:col-span-2">
          <Paperclip className="size-4" />{archivo ? archivo.name : 'Adjuntar comprobante (foto o PDF)'}
          <input type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => setArchivo(e.target.files?.[0] ?? null)} />
        </label>}
        {guest && <p className="text-xs text-muted-foreground sm:col-span-2">Comprobantes y acceso compartido: disponibles con cuenta.</p>}
        <div className="flex gap-2 sm:col-span-1 lg:col-span-4">
          <Button type="submit" disabled={action.busy} className={btn}>{action.busy ? 'Guardando…' : editId ? 'Guardar cambios' : 'Agregar'}</Button>
          {editId && <Button type="button" variant="outline" onClick={() => { setEditId(null); setF(vacio); }}>Cancelar edición</Button>}
        </div>
      </form>

      <div className="flex flex-wrap items-end gap-2 rounded-lg border bg-card p-3">
        <L t="Desde"><input type="date" className={input} value={filtro.desde} onChange={(e) => setFiltro({ ...filtro, desde: e.target.value })} /></L>
        <L t="Hasta"><input type="date" className={input} value={filtro.hasta} onChange={(e) => setFiltro({ ...filtro, hasta: e.target.value })} /></L>
        <L t="Categoría"><select className={input} value={filtro.categoria} onChange={(e) => setFiltro({ ...filtro, categoria: e.target.value })}><option value="">Todas</option>{[...new Set([...CAT_ING, ...CAT_EGR])].map((c) => <option key={c}>{c}</option>)}</select></L>
        <L t="Lote"><select className={input} value={filtro.lote_id} onChange={(e) => setFiltro({ ...filtro, lote_id: e.target.value })}><option value="">Todos</option>{lotes.map((l) => <option key={l.id} value={l.id}>{l.nombre}</option>)}</select></L>
        <Button variant="link" onClick={() => setFiltro({ desde: '', hasta: '', categoria: '', lote_id: '' })}>Limpiar</Button>
        <Button variant="outline" onClick={() => descargarCsv('movimientos.csv', ['Fecha', 'Tipo', 'Categoría', 'Descripción', 'Lote', 'Valor'], filtrados.map((m) => [fechaVisible(m.fecha), m.tipo, m.categoria, m.descripcion, loteNombre(lotes, m.lote_id), m.valor]))}>Exportar CSV</Button>
      </div>

      <div className="overflow-x-auto rounded-lg border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted text-left"><tr><th className="p-2">Fecha</th><th>Tipo</th><th>Categoría</th><th>Descripción</th><th>Lote</th><th className="text-right">Valor</th><th /></tr></thead>
          <tbody>
            {filtrados.length === 0 && <tr><td colSpan={7} className="p-4 text-center text-muted-foreground">Sin registros todavía.</td></tr>}
            {[...filtrados].sort((a, b) => b.fecha.localeCompare(a.fecha)).map((m) => (
              <tr key={m.id} className="border-t">
                <td className="p-2">{fechaVisible(m.fecha)}</td>
                <td className={m.tipo === 'ingreso' ? 'text-success' : 'text-destructive'}>{m.tipo === 'ingreso' ? 'Ingreso' : 'Egreso'}</td>
                <td>{m.categoria}</td>
                <td>{m.descripcion}{!guest && m.adjunto_url && <Button variant="link" className="px-1 text-xs" onClick={() => { if (m.adjunto_url) void verAdjunto(m.adjunto_url); }}>Ver comprobante</Button>}</td>
                <td>{loteNombre(lotes, m.lote_id)}</td>
                <td className="text-right font-semibold">{cop(m.valor)}</td>
                <td className="px-2"><RowActions disabled={action.busy} onEdit={() => editar(m)} onDuplicate={() => duplicar(m)} onDelete={() => action.remove('movimientos', m.id)} /></td>
              </tr>))}
          </tbody>
        </table>
      </div>

      <CuentasPorPagar cuentas={cuentas} action={action} />
      <Presupuesto data={data} action={action} />
    </div>
  );
}

function CuentasPorPagar({ cuentas, action }: { cuentas: FarmData['cuentas']; action: ReturnType<typeof useRecordActions> }) {
  const [f, setF] = useState({ proveedor: '', descripcion: '', valor: '', fecha_vencimiento: '' });
  const guardar = async (e: FormEvent) => {
    e.preventDefault();
    if (!f.proveedor || !Number(f.valor)) return;
    await action.run(async () => {
      await action.add('cuentas_por_pagar', { proveedor: f.proveedor, descripcion: f.descripcion, valor: Number(f.valor), fecha_vencimiento: f.fecha_vencimiento || null, pagada: false });
      setF({ proveedor: '', descripcion: '', valor: '', fecha_vencimiento: '' });
    });
  };
  const pendiente = cuentas.filter((c) => !c.pagada).reduce((s, c) => s + c.valor, 0);
  return (
    <Section title={`Cuentas por pagar y fiados — pendiente: ${cop(pendiente)}`}>
      <form onSubmit={guardar} className="mb-3 grid gap-3 sm:grid-cols-5">
        <input className={input} placeholder="Proveedor" value={f.proveedor} onChange={(e) => setF({ ...f, proveedor: e.target.value })} />
        <input className={input} placeholder="Descripción (ej: fiado de fertilizante)" value={f.descripcion} onChange={(e) => setF({ ...f, descripcion: e.target.value })} />
        <input type="number" min="0" className={input} placeholder="Valor $" value={f.valor} onChange={(e) => setF({ ...f, valor: e.target.value })} />
        <input type="date" className={input} value={f.fecha_vencimiento} onChange={(e) => setF({ ...f, fecha_vencimiento: e.target.value })} />
        <Button type="submit" disabled={action.busy} className={btn}>Agregar deuda</Button>
      </form>
      <table className="w-full text-sm">
        <thead className="text-left text-muted-foreground"><tr><th>Proveedor</th><th>Descripción</th><th>Vence</th><th className="text-right">Valor</th><th>Estado</th><th /></tr></thead>
        <tbody>
          {cuentas.length === 0 && <tr><td colSpan={6} className="py-3 text-center text-muted-foreground">Sin deudas registradas.</td></tr>}
          {cuentas.map((c) => (
            <tr key={c.id} className="border-t">
              <td className="py-2">{c.proveedor}</td><td>{c.descripcion}</td><td>{c.fecha_vencimiento ?? '—'}</td>
              <td className="text-right font-semibold">{cop(c.valor)}</td>
              <td>{c.pagada ? <span className="text-success">Pagada</span> : <Button variant="link" className="px-0 text-xs" disabled={action.busy} onClick={() => action.run(async () => { await action.update('cuentas_por_pagar', c.id, { proveedor: c.proveedor, descripcion: c.descripcion, valor: c.valor, fecha_vencimiento: c.fecha_vencimiento, pagada: true }); })}>Marcar pagada</Button>}</td>
              <td><RowActions disabled={action.busy} onDelete={() => action.remove('cuentas_por_pagar', c.id)} /></td>
            </tr>))}
        </tbody>
      </table>
    </Section>
  );
}

function Presupuesto({ data, action }: { data: FarmData; action: ReturnType<typeof useRecordActions> }) {
  const [mes, setMes] = useState(hoy().slice(0, 7));
  const [f, setF] = useState({ categoria: 'Mano de obra', valor: '' });
  const filas = presupuestoVsReal(data.presupuestos, data.movs, mes);
  const guardar = async (e: FormEvent) => {
    e.preventDefault();
    if (!Number(f.valor)) return;
    await action.run(async () => {
      const existente = data.presupuestos.find((p) => p.mes === mes && p.categoria === f.categoria);
      if (existente) await action.update('presupuestos', existente.id, { categoria: f.categoria, mes, valor: Number(f.valor) });
      else await action.add('presupuestos', { categoria: f.categoria, mes, valor: Number(f.valor) });
      setF({ ...f, valor: '' });
    });
  };
  return (
    <Section title="Presupuesto vs gasto real">
      <div className="mb-3 flex flex-wrap items-end gap-2">
        <L t="Mes"><input type="month" className={input} value={mes} onChange={(e) => setMes(e.target.value)} /></L>
        <form onSubmit={guardar} className="flex flex-wrap items-end gap-2">
          <L t="Categoría"><select className={input} value={f.categoria} onChange={(e) => setF({ ...f, categoria: e.target.value })}>{CAT_EGR.map((c) => <option key={c}>{c}</option>)}</select></L>
          <L t="Presupuesto $"><input type="number" min="0" className={input} value={f.valor} onChange={(e) => setF({ ...f, valor: e.target.value })} /></L>
          <Button type="submit" disabled={action.busy} className={btn}>Guardar</Button>
        </form>
      </div>
      {filas.length === 0 ? <p className="text-sm text-muted-foreground">No hay presupuesto para este mes.</p> : (
        <table className="w-full text-sm">
          <thead className="text-left text-muted-foreground"><tr><th>Categoría</th><th className="text-right">Presupuestado</th><th className="text-right">Gasto real</th><th className="text-right">Diferencia</th></tr></thead>
          <tbody>{filas.map((r) => (
            <tr key={r.categoria} className="border-t"><td className="py-2">{r.categoria}</td><td className="text-right">{cop(r.presupuestado)}</td><td className="text-right">{cop(r.real)}</td>
              <td className={`text-right font-semibold ${r.diferencia >= 0 ? 'text-success' : 'text-destructive'}`}>{cop(r.diferencia)}</td></tr>))}</tbody>
        </table>)}
    </Section>
  );
}
