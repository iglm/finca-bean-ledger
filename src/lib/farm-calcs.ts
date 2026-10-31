import type { Mov, Recoleccion, Presupuesto, Beneficio } from './farm-records';

export const KG_POR_ARROBA = 12.5;

/** Liquidación semanal: kilos y total a pagar por recolector dentro del rango [inicio, fin]. */
export function liquidacionSemanal(registros: Recoleccion[], inicio: string, fin: string) {
  const totales = new Map<string, { kilos: number; total: number }>();
  for (const r of registros) {
    if (r.fecha < inicio || r.fecha > fin) continue;
    const t = totales.get(r.recolector_id) ?? { kilos: 0, total: 0 };
    t.kilos += r.kilos;
    t.total += r.kilos * r.tarifa_kg;
    totales.set(r.recolector_id, t);
  }
  return totales;
}

/** Factor de rendimiento de cereza a pergamino seco: kg de cereza necesarios por kg de pergamino. */
export function factorRendimiento(kgEntrada: number, kgSalida: number) {
  if (kgEntrada <= 0 || kgSalida <= 0) return null;
  return kgEntrada / kgSalida;
}

/** Costo de producción por arroba (12.5 kg) de café producido. */
export function costoPorArroba(egresosTotales: number, kgProducidos: number) {
  if (kgProducidos <= 0) return null;
  return egresosTotales / (kgProducidos / KG_POR_ARROBA);
}

/** Comparativo interanual: ingresos y egresos agrupados por año. */
export function comparativoAnual(movs: Mov[]) {
  const porAnio: Record<string, { ingresos: number; egresos: number }> = {};
  for (const m of movs) {
    const anio = m.fecha.slice(0, 4);
    porAnio[anio] ??= { ingresos: 0, egresos: 0 };
    if (m.tipo === 'ingreso') porAnio[anio].ingresos += m.valor;
    else porAnio[anio].egresos += m.valor;
  }
  return Object.entries(porAnio).sort(([a], [b]) => a.localeCompare(b));
}

/** Presupuesto vs gasto real por categoría para un mes (AAAA-MM). */
export function presupuestoVsReal(presupuestos: Presupuesto[], movs: Mov[], mes: string) {
  return presupuestos
    .filter((p) => p.mes === mes)
    .map((p) => {
      const real = movs.filter((m) => m.tipo === 'egreso' && m.categoria === p.categoria && m.fecha.startsWith(mes)).reduce((s, m) => s + m.valor, 0);
      return { categoria: p.categoria, presupuestado: p.valor, real, diferencia: p.valor - real };
    });
}

/** Totales consolidados de una cosecha entre dos fechas. */
export function cierreCosecha(recoleccion: Recoleccion[], beneficio: Beneficio[], movs: Mov[], inicio: string, fin: string) {
  const enRango = (f: string) => f >= inicio && f <= fin;
  const kgCereza = recoleccion.filter((r) => enRango(r.fecha)).reduce((s, r) => s + r.kilos, 0);
  const kgPergamino = beneficio.filter((b) => enRango(b.fecha_inicio)).reduce((s, b) => s + b.kg_salida, 0);
  const ingresos = movs.filter((m) => m.tipo === 'ingreso' && enRango(m.fecha)).reduce((s, m) => s + m.valor, 0);
  const egresos = movs.filter((m) => m.tipo === 'egreso' && enRango(m.fecha)).reduce((s, m) => s + m.valor, 0);
  return { kgCereza, kgPergamino, ingresos, egresos, balance: ingresos - egresos };
}

/** Kilos de pergamino producidos en un año, a partir de los registros de beneficio/secado. */
export function kgPergaminoAnio(beneficio: Beneficio[], anio: string) {
  return beneficio.filter((b) => b.fecha_inicio.startsWith(anio)).reduce((s, b) => s + b.kg_salida, 0);
}
