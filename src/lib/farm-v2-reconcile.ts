import type { FarmData } from './farm-records';
import { typedRecords, type LaborLog, type Harvest, type Expense } from './farm-v2';

type NewRecord = { tipo: 'bitacora_labores' | 'pases_cosecha' | 'gastos_finca'; datos: Record<string, unknown> };

/** Ids de registros anteriores que ya tienen copia en el modelo nuevo. */
export function reconciledIds(data: FarmData) {
  const ids = new Set<string>();
  typedRecords<LaborLog>(data.v2, 'bitacora_labores').forEach(r => r.origen_id && ids.add(r.origen_id));
  typedRecords<Harvest>(data.v2, 'pases_cosecha').forEach(r => r.origen_id && ids.add(r.origen_id));
  typedRecords<Expense>(data.v2, 'gastos_finca').forEach(r => r.movimiento_id && ids.add(r.movimiento_id));
  return ids;
}

/** Mapea actividad→labor, planilla→pase y egreso→gasto para los registros con lote ligado a una finca. */
export function planReconcile(data: FarmData) {
  const done = reconciledIds(data);
  const fincaDe = (lote?: string | null) => data.lotes.find(l => l.id === lote)?.finca_id ?? null;
  const records: NewRecord[] = []; let skipped = 0;
  data.acts.filter(a => !done.has(a.id)).forEach(a => {
    const finca = fincaDe(a.lote_id); if (!finca || !a.lote_id) { skipped++; return; }
    records.push({ tipo: 'bitacora_labores', datos: { finca_id: finca, lote_id: a.lote_id, fecha: a.fecha, codigo: 'ANT', nombre: a.actividad, rubro: 'Registro anterior', cantidad: a.cantidad, unidad: a.unidad, jornales: a.jornales, responsable: 'Registro anterior', modalidad: 'Destajo', jornal_vigente: 0, destajo: a.costo, insumos: 0, norma: null, norma_tipo: 'cantidad_por_jornal', fitosanitaria: false, producto: '', dosis: '', carencia: null, movimiento_id: null, origen_id: a.id } });
  });
  data.recoleccion.filter(r => !done.has(r.id) && r.kilos > 0).forEach(r => {
    const finca = fincaDe(r.lote_id); if (!finca || !r.lote_id) { skipped++; return; }
    const nombre = data.recolectores.find(x => x.id === r.recolector_id)?.nombre ?? 'Recolector';
    records.push({ tipo: 'pases_cosecha', datos: { finca_id: finca, lote_id: r.lote_id, fecha: r.fecha, tipo: 'Pico', kilos: r.kilos, tarifa: r.tarifa_kg, responsable: nombre, personas: [{ nombre, kilos: r.kilos, tarifa: r.tarifa_kg }], origen_id: r.id } });
  });
  data.movs.filter(m => m.tipo === 'egreso' && !done.has(m.id)).forEach(m => {
    const finca = fincaDe(m.lote_id); if (!finca) { skipped++; return; }
    records.push({ tipo: 'gastos_finca', datos: { finca_id: finca, lote_id: m.lote_id ?? null, fecha: m.fecha, rubro: 'Otro', detalle: [m.categoria, m.descripcion].filter(Boolean).join(' · '), beneficiario: '', monto: m.valor, movimiento_id: m.id } });
  });
  return { records, skipped };
}
