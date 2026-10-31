import { useMemo, useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Button } from '@/components/ui/button';
import { cop, input, Card, Section } from './ledger-shared';
import { comparativoAnual, costoPorArroba, kgPergaminoAnio } from '@/lib/farm-calcs';
import type { FarmData } from '@/lib/farm-records';
import { Printer } from 'lucide-react';

const COLORES = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)'];

export function Resumen({ data }: { data: FarmData }) {
  const [mes, setMes] = useState('');
  const { movs, acts, beneficio, config } = data;
  const fm = movs.filter((m) => !mes || m.fecha.startsWith(mes));
  const fa = acts.filter((a) => !mes || a.fecha.startsWith(mes));
  const ing = fm.filter((m) => m.tipo === 'ingreso').reduce((s, m) => s + m.valor, 0);
  const egr = fm.filter((m) => m.tipo === 'egreso').reduce((s, m) => s + m.valor, 0);

  const porAct = useMemo(() => {
    const r: Record<string, { j: number; c: number; u: string; costo: number }> = {};
    fa.forEach((a) => {
      const k = `${a.actividad}|${a.unidad}`;
      r[k] ??= { j: 0, c: 0, u: a.unidad, costo: 0 };
      r[k].j += a.jornales; r[k].c += a.cantidad; r[k].costo += a.costo;
    });
    return Object.entries(r);
  }, [fa]);

  const gastosPorCat = useMemo(() => {
    const r: Record<string, number> = {};
    fm.filter((m) => m.tipo === 'egreso').forEach((m) => { r[m.categoria] = (r[m.categoria] ?? 0) + m.valor; });
    return Object.entries(r).map(([name, value]) => ({ name, value }));
  }, [fm]);

  const porMes = useMemo(() => {
    const r: Record<string, { mes: string; ingresos: number; egresos: number }> = {};
    movs.forEach((m) => {
      const k = m.fecha.slice(0, 7);
      r[k] ??= { mes: k, ingresos: 0, egresos: 0 };
      if (m.tipo === 'ingreso') r[k].ingresos += m.valor; else r[k].egresos += m.valor;
    });
    return Object.values(r).sort((a, b) => a.mes.localeCompare(b.mes)).slice(-12)
      .map((m) => ({ ...m, etiqueta: new Date(Number(m.mes.slice(0, 4)), Number(m.mes.slice(5, 7)) - 1, 1).toLocaleDateString('es-CO', { month: 'short', year: 'numeric' }) }));
  }, [movs]);

  const anual = useMemo(() => comparativoAnual(movs), [movs]);
  const anioActual = String(new Date().getFullYear());
  const egrAnio = movs.filter((m) => m.tipo === 'egreso' && m.fecha.startsWith(anioActual)).reduce((s, m) => s + m.valor, 0);
  const kgAnio = kgPergaminoAnio(beneficio, anioActual);
  const costoArr = costoPorArroba(egrAnio, kgAnio);

  return (
    <div className="space-y-6 print:p-4">
      <div className="flex flex-wrap items-center gap-2 print:hidden">
        <label className="text-sm text-muted-foreground">Mes:</label>
        <input type="month" className={input + ' max-w-48'} value={mes} onChange={(e) => setMes(e.target.value)} />
        {mes && <Button variant="link" onClick={() => setMes('')}>Ver todo</Button>}
        <Button variant="outline" onClick={() => window.print()}><Printer />Imprimir resumen</Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card t="Ingresos" v={cop(ing)} tone="text-success" />
        <Card t="Egresos" v={cop(egr)} tone="text-destructive" />
        <Card t="Balance" v={cop(ing - egr)} tone={ing - egr >= 0 ? 'text-success' : 'text-destructive'} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card t={`Costo por arroba producida (${anioActual})`} v={costoArr != null ? cop(costoArr) : 'Sin producción registrada'} />
        <Card t="Precio de venta por arroba (punto de equilibrio)" v={config.precio_arroba ? cop(config.precio_arroba) : 'Configúralo en Ajustes'}
          tone={costoArr != null && config.precio_arroba > 0 ? (config.precio_arroba >= costoArr ? 'text-success' : 'text-destructive') : undefined} />
      </div>
      {costoArr != null && config.precio_arroba > 0 && (
        <p className={`rounded-lg border p-3 text-sm ${config.precio_arroba >= costoArr ? 'text-success' : 'text-destructive'}`}>
          {config.precio_arroba >= costoArr
            ? `El precio de venta supera tu costo por arroba en ${cop(config.precio_arroba - costoArr)}. Vas por encima del punto de equilibrio.`
            : `Tu costo por arroba supera el precio de venta en ${cop(costoArr - config.precio_arroba)}. Estás por debajo del punto de equilibrio.`}
        </p>
      )}
      <div className="grid gap-6 lg:grid-cols-2 print:hidden">
        <Section title="Gastos por categoría">
          {gastosPorCat.length === 0 ? <p className="text-sm text-muted-foreground">Sin egresos en el periodo.</p> : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart><Pie data={gastosPorCat} dataKey="value" nameKey="name" label={(p) => p.name}>{gastosPorCat.map((_, i) => <Cell key={i} fill={COLORES[i % COLORES.length]} />)}</Pie><Tooltip formatter={(v) => cop(Number(v))} /></PieChart>
            </ResponsiveContainer>)}
        </Section>
        <Section title="Ingresos vs egresos por mes">
          {porMes.length === 0 ? <p className="text-sm text-muted-foreground">Sin movimientos todavía.</p> : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={porMes}><XAxis dataKey="etiqueta" fontSize={11} /><YAxis fontSize={11} /><Tooltip formatter={(v) => cop(Number(v))} /><Legend />
                <Bar dataKey="ingresos" fill="var(--chart-2)" /><Bar dataKey="egresos" fill="var(--chart-1)" /></BarChart>
            </ResponsiveContainer>)}
        </Section>
      </div>
      <Section title="Comparativo entre años">
        {anual.length === 0 ? <p className="text-sm text-muted-foreground">Sin movimientos todavía.</p> : (
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground"><tr><th>Año</th><th className="text-right">Ingresos</th><th className="text-right">Egresos</th><th className="text-right">Balance</th></tr></thead>
            <tbody>{anual.map(([anio, r]) => (
              <tr key={anio} className="border-t"><td className="py-2">{anio}</td><td className="text-right text-success">{cop(r.ingresos)}</td><td className="text-right text-destructive">{cop(r.egresos)}</td><td className="text-right font-semibold">{cop(r.ingresos - r.egresos)}</td></tr>))}</tbody>
          </table>)}
      </Section>
      <Section title="Rendimiento por actividad">
        {porAct.length === 0 ? <p className="text-sm text-muted-foreground">Aún no hay actividades registradas.</p> : (
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground"><tr><th>Actividad</th><th>Jornales</th><th>Cantidad</th><th>Rendimiento / jornal</th><th>Costo por unidad</th></tr></thead>
            <tbody>{porAct.map(([k, r]) => (
              <tr key={k} className="border-t">
                <td className="py-2">{k.split('|')[0]}</td><td>{r.j}</td><td>{r.c} {r.u}</td>
                <td className="font-semibold">{r.j ? (r.c / r.j).toFixed(1) : '—'} {r.u}</td>
                <td>{r.c ? cop(r.costo / r.c) : '—'}</td>
              </tr>))}</tbody>
          </table>)}
      </Section>
    </div>
  );
}
