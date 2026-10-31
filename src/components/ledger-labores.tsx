import { useMemo, useState, type FormEvent } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Button } from '@/components/ui/button';
import { cop, hoy, input, btn, L, Section, useRecordActions, RowActions, descargarCsv, loteNombre, fechaVisible } from './ledger-shared';
import type { FarmData, Act } from '@/lib/farm-records';

const ACTS = ['Recolección', 'Fertilización', 'Desyerba / plateo', 'Fumigación', 'Siembra', 'Poda / zoca', 'Beneficio', 'Secado', 'Otra'];
const UNIDADES = ['kg', 'arrobas', 'árboles', 'plantas', 'bultos', 'litros', 'cuadras'];
const vacio = { fecha: hoy(), actividad: 'Recolección', lote_id: '', trabajadores: '1', jornales: '1', cantidad: '', unidad: 'kg', costo: '' };

export function Labores({ data }: { data: FarmData }) {
  const { acts, lotes, planes, lluvias, historial, dosis, insumos } = data;
  const action = useRecordActions();
  const [f, setF] = useState(vacio);
  const [editId, setEditId] = useState<string | null>(null);
  const [filtro, setFiltro] = useState({ desde: '', hasta: '', actividad: '', lote_id: '' });

  const guardar = async (e: FormEvent) => {
    e.preventDefault();
    await action.run(async () => {
      const values = { fecha: f.fecha, actividad: f.actividad, lote: loteNombre(lotes, f.lote_id), lote_id: f.lote_id || null, trabajadores: Number(f.trabajadores) || 0, jornales: Number(f.jornales) || 0, cantidad: Number(f.cantidad) || 0, unidad: f.unidad, costo: Number(f.costo) || 0 };
      if (editId) await action.update('actividades', editId, values);
      else await action.add('actividades', values);
      setF({ ...vacio, actividad: f.actividad, unidad: f.unidad }); setEditId(null);
    });
  };
  const editar = (a: Act) => { setEditId(a.id); setF({ fecha: a.fecha, actividad: a.actividad, lote_id: a.lote_id ?? '', trabajadores: String(a.trabajadores), jornales: String(a.jornales), cantidad: String(a.cantidad), unidad: a.unidad, costo: String(a.costo) }); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const duplicar = (a: Act) => action.run(async () => { await action.add('actividades', { fecha: hoy(), actividad: a.actividad, lote: a.lote, lote_id: a.lote_id ?? null, trabajadores: a.trabajadores, jornales: a.jornales, cantidad: a.cantidad, unidad: a.unidad, costo: a.costo }); });

  const filtradas = useMemo(() => acts.filter((a) =>
    (!filtro.desde || a.fecha >= filtro.desde) && (!filtro.hasta || a.fecha <= filtro.hasta) &&
    (!filtro.actividad || a.actividad === filtro.actividad) && (!filtro.lote_id || a.lote_id === filtro.lote_id)
  ), [acts, filtro]);

  return (
    <div className="space-y-6">
      {action.error && <p role="alert" className="text-sm text-destructive">{action.error}</p>}
      <form onSubmit={guardar} className="grid gap-3 rounded-lg border bg-card p-4 sm:grid-cols-4">
        <L t="Fecha"><input type="date" className={input} value={f.fecha} onChange={(e) => setF({ ...f, fecha: e.target.value })} /></L>
        <L t="Actividad"><select className={input} value={f.actividad} onChange={(e) => setF({ ...f, actividad: e.target.value })}>{ACTS.map((a) => <option key={a}>{a}</option>)}</select></L>
        <L t="Lote"><select className={input} value={f.lote_id} onChange={(e) => setF({ ...f, lote_id: e.target.value })}><option value="">Sin lote</option>{lotes.map((l) => <option key={l.id} value={l.id}>{l.nombre}</option>)}</select></L>
        <L t="Trabajadores"><input type="number" min="0" className={input} value={f.trabajadores} onChange={(e) => setF({ ...f, trabajadores: e.target.value })} /></L>
        <L t="Jornales"><input type="number" min="0" step="0.5" className={input} value={f.jornales} onChange={(e) => setF({ ...f, jornales: e.target.value })} /></L>
        <L t="Cantidad lograda"><input type="number" min="0" className={input} value={f.cantidad} onChange={(e) => setF({ ...f, cantidad: e.target.value })} placeholder="Ej: 120" /></L>
        <L t="Unidad"><select className={input} value={f.unidad} onChange={(e) => setF({ ...f, unidad: e.target.value })}>{UNIDADES.map((u) => <option key={u}>{u}</option>)}</select></L>
        <L t="Costo total $"><input type="number" min="0" className={input} value={f.costo} onChange={(e) => setF({ ...f, costo: e.target.value })} /></L>
        <div className="flex gap-2 sm:col-span-4">
          <Button type="submit" disabled={action.busy} className={btn}>{action.busy ? 'Guardando…' : editId ? 'Guardar cambios' : 'Registrar actividad'}</Button>
          {editId && <Button type="button" variant="outline" onClick={() => { setEditId(null); setF(vacio); }}>Cancelar edición</Button>}
        </div>
      </form>

      <div className="flex flex-wrap items-end gap-2 rounded-lg border bg-card p-3">
        <L t="Desde"><input type="date" className={input} value={filtro.desde} onChange={(e) => setFiltro({ ...filtro, desde: e.target.value })} /></L>
        <L t="Hasta"><input type="date" className={input} value={filtro.hasta} onChange={(e) => setFiltro({ ...filtro, hasta: e.target.value })} /></L>
        <L t="Actividad"><select className={input} value={filtro.actividad} onChange={(e) => setFiltro({ ...filtro, actividad: e.target.value })}><option value="">Todas</option>{ACTS.map((a) => <option key={a}>{a}</option>)}</select></L>
        <L t="Lote"><select className={input} value={filtro.lote_id} onChange={(e) => setFiltro({ ...filtro, lote_id: e.target.value })}><option value="">Todos</option>{lotes.map((l) => <option key={l.id} value={l.id}>{l.nombre}</option>)}</select></L>
        <Button variant="link" onClick={() => setFiltro({ desde: '', hasta: '', actividad: '', lote_id: '' })}>Limpiar</Button>
        <Button variant="outline" onClick={() => descargarCsv('actividades.csv', ['Fecha', 'Actividad', 'Lote', 'Trabajadores', 'Jornales', 'Cantidad', 'Unidad', 'Costo'], filtradas.map((a) => [fechaVisible(a.fecha), a.actividad, a.lote, a.trabajadores, a.jornales, a.cantidad, a.unidad, a.costo]))}>Exportar CSV</Button>
      </div>

      <div className="overflow-x-auto rounded-lg border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted text-left"><tr><th className="p-2">Fecha</th><th>Actividad</th><th>Lote</th><th>Trab.</th><th>Jornales</th><th>Cantidad</th><th>Rend./jornal</th><th>Costo</th><th /></tr></thead>
          <tbody>
            {filtradas.length === 0 && <tr><td colSpan={9} className="p-4 text-center text-muted-foreground">Sin actividades todavía.</td></tr>}
            {[...filtradas].sort((a, b) => b.fecha.localeCompare(a.fecha)).map((a) => (
              <tr key={a.id} className="border-t">
                <td className="p-2">{fechaVisible(a.fecha)}</td><td>{a.actividad}</td><td>{a.lote}</td><td>{a.trabajadores}</td><td>{a.jornales}</td>
                <td>{a.cantidad} {a.unidad}</td>
                <td className="font-semibold">{a.jornales ? (a.cantidad / a.jornales).toFixed(1) : '—'} {a.unidad}</td>
                <td>{cop(a.costo)}</td>
                <td className="px-2"><RowActions disabled={action.busy} onEdit={() => editar(a)} onDuplicate={() => duplicar(a)} onDelete={() => action.remove('actividades', a.id)} /></td>
              </tr>))}
          </tbody>
        </table>
      </div>

      <Planificador planes={planes} lotes={lotes} action={action} />
      <Lluvias lluvias={lluvias} lotes={lotes} action={action} />
      <Cuaderno data={{ acts, historial, dosis, insumos, lotes }} />
    </div>
  );
}

function Planificador({ planes, lotes, action }: { planes: FarmData['planes']; lotes: FarmData['lotes']; action: ReturnType<typeof useRecordActions> }) {
  const [f, setF] = useState({ fecha_programada: hoy(), labor: 'Fertilización', lote_id: '' });
  const guardar = async (e: FormEvent) => {
    e.preventDefault();
    await action.run(async () => {
      await action.add('planificador_labores', { fecha_programada: f.fecha_programada, labor: f.labor, lote_id: f.lote_id || null, estado: 'pendiente' });
    });
  };
  const ordenados = [...planes].sort((a, b) => a.fecha_programada.localeCompare(b.fecha_programada));
  return (
    <Section title="Planificador de labores">
      <form onSubmit={guardar} className="mb-3 flex flex-wrap items-end gap-2">
        <L t="Fecha"><input type="date" className={input} value={f.fecha_programada} onChange={(e) => setF({ ...f, fecha_programada: e.target.value })} /></L>
        <L t="Labor"><select className={input} value={f.labor} onChange={(e) => setF({ ...f, labor: e.target.value })}>{ACTS.map((a) => <option key={a}>{a}</option>)}</select></L>
        <L t="Lote"><select className={input} value={f.lote_id} onChange={(e) => setF({ ...f, lote_id: e.target.value })}><option value="">Sin lote</option>{lotes.map((l) => <option key={l.id} value={l.id}>{l.nombre}</option>)}</select></L>
        <Button type="submit" disabled={action.busy} className={btn}>Programar</Button>
      </form>
      {ordenados.length === 0 ? <p className="text-sm text-muted-foreground">No hay labores programadas.</p> : (
        <ul className="divide-y text-sm">
          {ordenados.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <span className={p.estado === 'hecha' ? 'text-muted-foreground line-through' : ''}>{fechaVisible(p.fecha_programada)} — {p.labor}{loteNombre(lotes, p.lote_id) ? ` (${loteNombre(lotes, p.lote_id)})` : ''}</span>
              <span className="flex items-center gap-2">
                {p.estado === 'pendiente' && <Button variant="link" className="px-0 text-xs" disabled={action.busy} onClick={() => action.run(async () => { await action.update('planificador_labores', p.id, { fecha_programada: p.fecha_programada, labor: p.labor, lote_id: p.lote_id, estado: 'hecha' }); })}>Marcar hecha</Button>}
                <RowActions disabled={action.busy} onDelete={() => action.remove('planificador_labores', p.id)} />
              </span>
            </li>))}
        </ul>)}
    </Section>
  );
}

function Lluvias({ lluvias, lotes, action }: { lluvias: FarmData['lluvias']; lotes: FarmData['lotes']; action: ReturnType<typeof useRecordActions> }) {
  const [f, setF] = useState({ fecha: hoy(), mm: '', lote_id: '' });
  const guardar = async (e: FormEvent) => {
    e.preventDefault();
    if (!Number(f.mm)) return;
    await action.run(async () => {
      await action.add('lluvias', { fecha: f.fecha, mm: Number(f.mm), lote_id: f.lote_id || null });
      setF({ ...f, mm: '' });
    });
  };
  const porMes = useMemo(() => {
    const r: Record<string, number> = {};
    lluvias.forEach((l) => { const k = l.fecha.slice(0, 7); r[k] = (r[k] ?? 0) + l.mm; });
    return Object.entries(r).map(([mes, mm]) => ({ mes, mm })).sort((a, b) => a.mes.localeCompare(b.mes)).slice(-12);
  }, [lluvias]);
  return (
    <Section title="Registro de lluvias (pluviómetro)">
      <form onSubmit={guardar} className="mb-3 flex flex-wrap items-end gap-2">
        <L t="Fecha"><input type="date" className={input} value={f.fecha} onChange={(e) => setF({ ...f, fecha: e.target.value })} /></L>
        <L t="Milímetros"><input type="number" min="0" step="0.1" className={input} value={f.mm} onChange={(e) => setF({ ...f, mm: e.target.value })} /></L>
        <L t="Lote (opcional)"><select className={input} value={f.lote_id} onChange={(e) => setF({ ...f, lote_id: e.target.value })}><option value="">General</option>{lotes.map((l) => <option key={l.id} value={l.id}>{l.nombre}</option>)}</select></L>
        <Button type="submit" disabled={action.busy} className={btn}>Registrar</Button>
      </form>
      {porMes.length > 0 && (
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={porMes}><XAxis dataKey="mes" fontSize={11} /><YAxis fontSize={11} /><Tooltip formatter={(v) => `${v} mm`} /><Bar dataKey="mm" fill="var(--chart-3)" /></BarChart>
        </ResponsiveContainer>)}
      <ul className="mt-2 divide-y text-sm">
        {[...lluvias].sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 10).map((l) => (
          <li key={l.id} className="flex items-center justify-between py-1.5">
            <span>{fechaVisible(l.fecha)} — {l.mm} mm{loteNombre(lotes, l.lote_id) ? ` (${loteNombre(lotes, l.lote_id)})` : ''}</span>
            <RowActions disabled={action.busy} onDelete={() => action.remove('lluvias', l.id)} />
          </li>))}
      </ul>
    </Section>
  );
}

function Cuaderno({ data }: { data: Pick<FarmData, 'acts' | 'historial' | 'dosis' | 'insumos' | 'lotes'> }) {
  const entradas = useMemo(() => {
    const lista: { fecha: string; texto: string }[] = [];
    data.acts.forEach((a) => lista.push({ fecha: a.fecha, texto: `${a.actividad}${a.lote ? ` en ${a.lote}` : ''}: ${a.cantidad} ${a.unidad} con ${a.jornales} jornales` }));
    data.historial.forEach((h) => lista.push({ fecha: h.fecha, texto: `${h.tipo} en ${loteNombre(data.lotes, h.lote_id)}: ${h.descripcion}` }));
    data.dosis.forEach((d) => lista.push({ fecha: d.fecha, texto: `Dosis de ${data.insumos.find((i) => i.id === d.insumo_id)?.nombre ?? 'insumo'} en ${loteNombre(data.lotes, d.lote_id)}: ${d.dosis_por_arbol} por árbol` }));
    return lista.sort((a, b) => b.fecha.localeCompare(a.fecha));
  }, [data]);
  return (
    <Section title="Cuaderno de campo (para certificaciones)" actions={<Button variant="outline" onClick={() => descargarCsv('cuaderno-de-campo.csv', ['Fecha', 'Registro'], entradas.map((e) => [fechaVisible(e.fecha), e.texto]))}>Exportar CSV</Button>}>
      {entradas.length === 0 ? <p className="text-sm text-muted-foreground">Aún no hay registros.</p> : (
        <ul className="divide-y text-sm">{entradas.slice(0, 50).map((e, i) => <li key={i} className="py-1.5"><span className="text-muted-foreground">{fechaVisible(e.fecha)}</span> — {e.texto}</li>)}</ul>)}
    </Section>
  );
}
