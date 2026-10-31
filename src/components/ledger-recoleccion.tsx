import { useMemo, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { cop, hoy, input, btn, L, Section, useRecordActions, RowActions, descargarCsv, loteNombre, fechaVisible } from './ledger-shared';
import { liquidacionSemanal } from '@/lib/farm-calcs';
import type { FarmData } from '@/lib/farm-records';

function lunesDe(fecha: string) {
  const d = new Date(fecha + 'T12:00:00');
  const dia = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - dia);
  return d.toISOString().slice(0, 10);
}
function sumarDias(fecha: string, dias: number) {
  const d = new Date(fecha + 'T12:00:00');
  d.setDate(d.getDate() + dias);
  return d.toISOString().slice(0, 10);
}

export function Recoleccion({ data }: { data: FarmData }) {
  const { recolectores, recoleccion, liquidaciones, lotes } = data;
  const action = useRecordActions();
  const [rec, setRec] = useState({ nombre: '', tarifa_kg: '' });
  const [f, setF] = useState({ recolector_id: '', lote_id: '', fecha: hoy(), kilos: '', tarifa_kg: '' });
  const [semana, setSemana] = useState(lunesDe(hoy()));

  const guardarRecolector = async (e: FormEvent) => {
    e.preventDefault();
    if (!rec.nombre) return;
    await action.run(async () => { await action.add('recolectores', { nombre: rec.nombre, tarifa_kg: Number(rec.tarifa_kg) || 0, activo: true }); setRec({ nombre: '', tarifa_kg: '' }); });
  };
  const guardarDia = async (e: FormEvent) => {
    e.preventDefault();
    if (!f.recolector_id || !Number(f.kilos)) return;
    await action.run(async () => {
      await action.add('recoleccion_diaria', { recolector_id: f.recolector_id, lote_id: f.lote_id || null, fecha: f.fecha, kilos: Number(f.kilos), tarifa_kg: Number(f.tarifa_kg) || 0 });
      setF({ ...f, kilos: '' });
    });
  };

  const finSemana = sumarDias(semana, 6);
  const totales = useMemo(() => liquidacionSemanal(recoleccion, semana, finSemana), [recoleccion, semana, finSemana]);
  const yaLiquidada = (recolectorId: string) => liquidaciones.some((l) => l.recolector_id === recolectorId && l.semana_inicio === semana);

  const liquidar = async () => action.run(async () => {
    for (const [recolector_id, t] of totales) {
      if (yaLiquidada(recolector_id)) continue;
      await action.add('liquidaciones', { recolector_id, semana_inicio: semana, semana_fin: finSemana, total_kilos: t.kilos, total_pagar: t.total, pagada: false });
    }
  });

  return (
    <div className="space-y-6">
      {action.error && <p role="alert" className="text-sm text-destructive">{action.error}</p>}
      <Section title="Recolectores">
        <form onSubmit={guardarRecolector} className="mb-3 flex flex-wrap items-end gap-2">
          <L t="Nombre"><input className={input} value={rec.nombre} onChange={(e) => setRec({ ...rec, nombre: e.target.value })} /></L>
          <L t="Tarifa por kilo $"><input type="number" min="0" className={input} value={rec.tarifa_kg} onChange={(e) => setRec({ ...rec, tarifa_kg: e.target.value })} /></L>
          <Button type="submit" disabled={action.busy} className={btn}>Agregar</Button>
        </form>
        {recolectores.length === 0 ? <p className="text-sm text-muted-foreground">Registra tus recolectores con su tarifa por kilo.</p> : (
          <ul className="divide-y text-sm">{recolectores.map((r) => (
            <li key={r.id} className="flex items-center justify-between py-2">
              <span><strong>{r.nombre}</strong> — {cop(r.tarifa_kg)}/kg{!r.activo && <span className="text-muted-foreground"> (inactivo)</span>}</span>
              <span className="flex items-center gap-2">
                {r.activo && <Button variant="link" className="px-0 text-xs" disabled={action.busy} onClick={() => action.run(async () => { await action.update('recolectores', r.id, { nombre: r.nombre, tarifa_kg: r.tarifa_kg, activo: false }); })}>Desactivar</Button>}
                <RowActions disabled={action.busy} onDelete={() => action.remove('recolectores', r.id)} />
              </span>
            </li>))}</ul>)}
      </Section>

      <Section title="Planilla diaria de recolección" actions={<Button variant="outline" onClick={() => descargarCsv('recoleccion.csv', ['Fecha', 'Recolector', 'Lote', 'Kilos', 'Tarifa', 'Total'], recoleccion.map((r) => [fechaVisible(r.fecha), recolectores.find((x) => x.id === r.recolector_id)?.nombre ?? '', loteNombre(lotes, r.lote_id), r.kilos, r.tarifa_kg, r.kilos * r.tarifa_kg]))}>Exportar CSV</Button>}>
        <form onSubmit={guardarDia} className="mb-3 grid gap-3 sm:grid-cols-5">
          <L t="Recolector"><select className={input} value={f.recolector_id} onChange={(e) => { const r = recolectores.find((x) => x.id === e.target.value); setF({ ...f, recolector_id: e.target.value, tarifa_kg: r ? String(r.tarifa_kg) : f.tarifa_kg }); }}><option value="">Elige…</option>{recolectores.filter((r) => r.activo).map((r) => <option key={r.id} value={r.id}>{r.nombre}</option>)}</select></L>
          <L t="Fecha"><input type="date" className={input} value={f.fecha} onChange={(e) => setF({ ...f, fecha: e.target.value })} /></L>
          <L t="Lote"><select className={input} value={f.lote_id} onChange={(e) => setF({ ...f, lote_id: e.target.value })}><option value="">Sin lote</option>{lotes.map((l) => <option key={l.id} value={l.id}>{l.nombre}</option>)}</select></L>
          <L t="Kilos de cereza"><input type="number" min="0" step="0.1" className={input} value={f.kilos} onChange={(e) => setF({ ...f, kilos: e.target.value })} /></L>
          <L t="Tarifa $/kg"><input type="number" min="0" className={input} value={f.tarifa_kg} onChange={(e) => setF({ ...f, tarifa_kg: e.target.value })} /></L>
          <div className="sm:col-span-5"><Button type="submit" disabled={action.busy} className={btn}>Registrar día</Button></div>
        </form>
        <div className="overflow-x-auto"><table className="w-full text-sm">
          <thead className="text-left text-muted-foreground"><tr><th>Fecha</th><th>Recolector</th><th>Lote</th><th className="text-right">Kilos</th><th className="text-right">A pagar</th><th /></tr></thead>
          <tbody>
            {recoleccion.length === 0 && <tr><td colSpan={6} className="py-3 text-center text-muted-foreground">Sin registros.</td></tr>}
            {[...recoleccion].sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 60).map((r) => (
              <tr key={r.id} className="border-t">
                <td className="py-1.5">{fechaVisible(r.fecha)}</td><td>{recolectores.find((x) => x.id === r.recolector_id)?.nombre ?? '—'}</td>
                <td>{loteNombre(lotes, r.lote_id)}</td><td className="text-right">{r.kilos}</td>
                <td className="text-right font-semibold">{cop(r.kilos * r.tarifa_kg)}</td>
                <td><RowActions disabled={action.busy} onDelete={() => action.remove('recoleccion_diaria', r.id)} /></td>
              </tr>))}
          </tbody>
        </table></div>
      </Section>

      <Section title="Liquidación semanal">
        <div className="mb-3 flex flex-wrap items-end gap-2">
          <L t="Semana que inicia"><input type="date" className={input} value={semana} onChange={(e) => setSemana(lunesDe(e.target.value))} /></L>
          <p className="text-sm text-muted-foreground">del {fechaVisible(semana)} al {fechaVisible(finSemana)}</p>
          <Button disabled={action.busy || totales.size === 0} className={btn} onClick={liquidar}>Registrar liquidación</Button>
        </div>
        {totales.size === 0 ? <p className="text-sm text-muted-foreground">No hay recolección registrada en esa semana.</p> : (
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground"><tr><th>Recolector</th><th className="text-right">Kilos</th><th className="text-right">Total a pagar</th><th>Estado</th></tr></thead>
            <tbody>{[...totales].map(([id, t]) => (
              <tr key={id} className="border-t"><td className="py-2">{recolectores.find((r) => r.id === id)?.nombre ?? '—'}</td>
                <td className="text-right">{t.kilos} kg</td><td className="text-right font-semibold">{cop(t.total)}</td>
                <td>{yaLiquidada(id) ? <span className="text-success">Liquidada</span> : 'Pendiente'}</td></tr>))}</tbody>
          </table>)}
        {liquidaciones.length > 0 && (
          <div className="mt-4">
            <h3 className="mb-2 text-sm font-semibold">Liquidaciones registradas</h3>
            <ul className="divide-y text-sm">{[...liquidaciones].sort((a, b) => b.semana_inicio.localeCompare(a.semana_inicio)).map((l) => (
              <li key={l.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                <span>{fechaVisible(l.semana_inicio)} al {fechaVisible(l.semana_fin)} — {recolectores.find((r) => r.id === l.recolector_id)?.nombre ?? '—'}: {l.total_kilos} kg = <strong>{cop(l.total_pagar)}</strong></span>
                <span className="flex items-center gap-2">
                  {l.pagada ? <span className="text-success">Pagada</span> : <Button variant="link" className="px-0 text-xs" disabled={action.busy} onClick={() => action.run(async () => { await action.update('liquidaciones', l.id, { recolector_id: l.recolector_id, semana_inicio: l.semana_inicio, semana_fin: l.semana_fin, total_kilos: l.total_kilos, total_pagar: l.total_pagar, pagada: true }); })}>Marcar pagada</Button>}
                  <RowActions disabled={action.busy} onDelete={() => action.remove('liquidaciones', l.id)} />
                </span>
              </li>))}</ul>
          </div>)}
      </Section>
    </div>
  );
}
