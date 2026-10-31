import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { hoy, input, btn, L, Section, useRecordActions, RowActions, loteNombre, fechaVisible } from './ledger-shared';
import type { FarmData } from '@/lib/farm-records';
import { TriangleAlert } from 'lucide-react';

export function Inventario({ data }: { data: FarmData }) {
  const { insumos, movInsumos, dosis, lotes } = data;
  const action = useRecordActions();
  const [ins, setIns] = useState({ nombre: '', unidad: 'kg', stock: '', stock_minimo: '' });
  const [mov, setMov] = useState<{ insumo_id: string; fecha: string; tipo: 'entrada' | 'salida'; cantidad: string; nota: string }>({ insumo_id: '', fecha: hoy(), tipo: 'entrada', cantidad: '', nota: '' });
  const [d, setD] = useState({ insumo_id: '', lote_id: '', fecha: hoy(), dosis_por_arbol: '' });

  const guardarInsumo = async (e: FormEvent) => {
    e.preventDefault();
    if (!ins.nombre) return;
    await action.run(async () => {
      await action.add('inventario_insumos', { nombre: ins.nombre, unidad: ins.unidad, stock: Number(ins.stock) || 0, stock_minimo: Number(ins.stock_minimo) || 0 });
      setIns({ nombre: '', unidad: 'kg', stock: '', stock_minimo: '' });
    });
  };
  const guardarMov = async (e: FormEvent) => {
    e.preventDefault();
    if (!mov.insumo_id || !Number(mov.cantidad)) return;
    await action.run(async () => {
      await action.add('movimientos_insumo', { insumo_id: mov.insumo_id, fecha: mov.fecha, tipo: mov.tipo, cantidad: Number(mov.cantidad), nota: mov.nota });
      setMov({ ...mov, cantidad: '', nota: '' });
    });
  };
  const guardarDosis = async (e: FormEvent) => {
    e.preventDefault();
    if (!d.insumo_id || !Number(d.dosis_por_arbol)) return;
    await action.run(async () => {
      await action.add('dosis_insumos', { insumo_id: d.insumo_id, lote_id: d.lote_id || null, fecha: d.fecha, dosis_por_arbol: Number(d.dosis_por_arbol) });
      setD({ ...d, dosis_por_arbol: '' });
    });
  };

  const bajos = insumos.filter((i) => i.stock_minimo > 0 && i.stock <= i.stock_minimo);

  return (
    <div className="space-y-6">
      {action.error && <p role="alert" className="text-sm text-destructive">{action.error}</p>}
      {bajos.length > 0 && (
        <p role="alert" className="flex items-center gap-2 rounded-lg border border-destructive bg-card p-3 text-sm text-destructive">
          <TriangleAlert className="size-4" /> Stock bajo: {bajos.map((i) => `${i.nombre} (${i.stock} ${i.unidad})`).join(', ')}.
        </p>)}
      <Section title="Insumos en bodega">
        <form onSubmit={guardarInsumo} className="mb-3 grid gap-3 sm:grid-cols-5">
          <L t="Nombre"><input className={input} value={ins.nombre} onChange={(e) => setIns({ ...ins, nombre: e.target.value })} placeholder="Ej: Fertilizante 18-18-18" /></L>
          <L t="Unidad"><select className={input} value={ins.unidad} onChange={(e) => setIns({ ...ins, unidad: e.target.value })}>{['kg', 'bultos', 'litros', 'gramos', 'unidades'].map((u) => <option key={u}>{u}</option>)}</select></L>
          <L t="Stock inicial"><input type="number" min="0" step="0.1" className={input} value={ins.stock} onChange={(e) => setIns({ ...ins, stock: e.target.value })} /></L>
          <L t="Stock mínimo (alerta)"><input type="number" min="0" step="0.1" className={input} value={ins.stock_minimo} onChange={(e) => setIns({ ...ins, stock_minimo: e.target.value })} /></L>
          <div className="flex items-end"><Button type="submit" disabled={action.busy} className={btn}>Agregar insumo</Button></div>
        </form>
        {insumos.length === 0 ? <p className="text-sm text-muted-foreground">Sin insumos registrados.</p> : (
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground"><tr><th>Insumo</th><th className="text-right">Stock</th><th className="text-right">Mínimo</th><th>Estado</th><th /></tr></thead>
            <tbody>{insumos.map((i) => (
              <tr key={i.id} className="border-t">
                <td className="py-2 font-semibold">{i.nombre}</td>
                <td className="text-right">{i.stock} {i.unidad}</td><td className="text-right">{i.stock_minimo} {i.unidad}</td>
                <td>{i.stock_minimo > 0 && i.stock <= i.stock_minimo ? <span className="text-destructive">Bajo</span> : <span className="text-success">OK</span>}</td>
                <td><RowActions disabled={action.busy} onDelete={() => action.remove('inventario_insumos', i.id)} /></td>
              </tr>))}</tbody>
          </table>)}
      </Section>

      <Section title="Entradas y salidas">
        <form onSubmit={guardarMov} className="mb-3 grid gap-3 sm:grid-cols-5">
          <L t="Insumo"><select className={input} value={mov.insumo_id} onChange={(e) => setMov({ ...mov, insumo_id: e.target.value })}><option value="">Elige…</option>{insumos.map((i) => <option key={i.id} value={i.id}>{i.nombre}</option>)}</select></L>
          <L t="Tipo"><select className={input} value={mov.tipo} onChange={(e) => setMov({ ...mov, tipo: e.target.value as 'entrada' | 'salida' })}><option value="entrada">Entrada (compra)</option><option value="salida">Salida (uso)</option></select></L>
          <L t="Fecha"><input type="date" className={input} value={mov.fecha} onChange={(e) => setMov({ ...mov, fecha: e.target.value })} /></L>
          <L t="Cantidad"><input type="number" min="0" step="0.1" className={input} value={mov.cantidad} onChange={(e) => setMov({ ...mov, cantidad: e.target.value })} /></L>
          <L t="Nota"><input className={input} value={mov.nota} onChange={(e) => setMov({ ...mov, nota: e.target.value })} /></L>
          <div className="sm:col-span-5"><Button type="submit" disabled={action.busy || !insumos.length} className={btn}>Registrar movimiento</Button></div>
        </form>
        <ul className="divide-y text-sm">
          {movInsumos.length === 0 && <li className="py-2 text-muted-foreground">Sin movimientos.</li>}
          {[...movInsumos].sort((a, b2) => b2.fecha.localeCompare(a.fecha)).slice(0, 30).map((m) => (
            <li key={m.id} className="flex items-center justify-between py-1.5">
              <span><span className="text-muted-foreground">{fechaVisible(m.fecha)}</span> — {m.tipo === 'entrada' ? 'Entrada' : 'Salida'} de {m.cantidad} {insumos.find((i) => i.id === m.insumo_id)?.unidad ?? ''} de <strong>{insumos.find((i) => i.id === m.insumo_id)?.nombre ?? '—'}</strong>{m.nota ? ` (${m.nota})` : ''}</span>
              <RowActions disabled={action.busy} onDelete={() => action.remove('movimientos_insumo', m.id)} />
            </li>))}
        </ul>
      </Section>

      <Section title="Dosis por árbol o área">
        <form onSubmit={guardarDosis} className="mb-3 flex flex-wrap items-end gap-2">
          <L t="Insumo"><select className={input} value={d.insumo_id} onChange={(e) => setD({ ...d, insumo_id: e.target.value })}><option value="">Elige…</option>{insumos.map((i) => <option key={i.id} value={i.id}>{i.nombre}</option>)}</select></L>
          <L t="Lote"><select className={input} value={d.lote_id} onChange={(e) => setD({ ...d, lote_id: e.target.value })}><option value="">General</option>{lotes.map((l) => <option key={l.id} value={l.id}>{l.nombre}</option>)}</select></L>
          <L t="Fecha"><input type="date" className={input} value={d.fecha} onChange={(e) => setD({ ...d, fecha: e.target.value })} /></L>
          <L t="Dosis por árbol"><input type="number" min="0" step="0.01" className={input} value={d.dosis_por_arbol} onChange={(e) => setD({ ...d, dosis_por_arbol: e.target.value })} placeholder="Ej: 0.25" /></L>
          <Button type="submit" disabled={action.busy || !insumos.length} className={btn}>Registrar dosis</Button>
        </form>
        <ul className="divide-y text-sm">
          {dosis.length === 0 && <li className="py-2 text-muted-foreground">Sin dosis registradas.</li>}
          {[...dosis].sort((a, b2) => b2.fecha.localeCompare(a.fecha)).map((x) => (
            <li key={x.id} className="flex items-center justify-between py-1.5">
              <span><span className="text-muted-foreground">{fechaVisible(x.fecha)}</span> — {insumos.find((i) => i.id === x.insumo_id)?.nombre ?? '—'}: {x.dosis_por_arbol} por árbol en {loteNombre(lotes, x.lote_id) || 'toda la finca'}</span>
              <RowActions disabled={action.busy} onDelete={() => action.remove('dosis_insumos', x.id)} />
            </li>))}
        </ul>
      </Section>
    </div>
  );
}
