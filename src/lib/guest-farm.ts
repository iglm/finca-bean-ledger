import { queryOptions } from '@tanstack/react-query';
import * as records from './farm-records';
import { applyQueue, TABLE_KEY, type QueuedOp } from './offline-queue';

const STORAGE_KEY = 'finca-invitado:v1';
const schemas = {
  registros_v2: records.v2Schema,
  movimientos: records.movementSchema, actividades: records.activitySchema,
  fincas: records.fincaSchema, lotes: records.loteSchema, historial_agronomico: records.historialSchema,
  recolectores: records.recolectorSchema, recoleccion_diaria: records.recoleccionSchema,
  liquidaciones: records.liquidacionSchema, calidad_cafe: records.calidadSchema,
  beneficio_secado: records.beneficioSchema, cuentas_por_pagar: records.cuentaSchema,
  presupuestos: records.presupuestoSchema, inventario_insumos: records.insumoSchema,
  movimientos_insumo: records.movInsumoSchema, dosis_insumos: records.dosisSchema,
  planificador_labores: records.planSchema, lluvias: records.lluviaSchema, cosechas: records.cosechaSchema,
};

export function emptyGuestFarm(): records.FarmData {
  return { v2:[], movs: [], acts: [], fincas: [], lotes: [], historial: [], recolectores: [], recoleccion: [],
    liquidaciones: [], calidad: [], beneficio: [], cuentas: [], presupuestos: [], insumos: [],
    movInsumos: [], dosis: [], planes: [], lluvias: [], cosechas: [],
    config: { tarifa_jornal: 0, precio_arroba: 0 }, rol: 'invitado', miembros: [] };
}

export function readGuestFarm(): records.FarmData {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? { ...emptyGuestFarm(), ...JSON.parse(saved), rol: 'invitado', miembros: [] } : emptyGuestFarm();
}

function saveGuestFarm(data: records.FarmData) {
  // Do not swallow quota/storage errors: the form must not claim the record was saved.
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function mutateGuestFarm(op: QueuedOp): { id: string } {
  const schema = schemas[op.table as keyof typeof schemas];
  if (!schema) throw new Error('Registro no válido.');
  const data = readGuestFarm();
  const key = TABLE_KEY[op.table];
  if (!key) throw new Error('Registro no válido.');
  if (op.op !== 'add' && !(data[key] as { id: string }[]).some(row => row.id === op.id)) throw new Error('Registro no encontrado.');
  const validated = op.op === 'delete' ? op : { ...op, values: schema.parse(op.values) };
  saveGuestFarm(applyQueue(data, [validated]));
  return { id: op.id };
}

export function saveGuestConfig(values: unknown) {
  saveGuestFarm({ ...readGuestFarm(), config: records.configSchema.parse(values) });
}
export function restoreGuestFarm(restored:records.FarmData){const current=readGuestFarm();const merged={...current};for(const key of Object.values(TABLE_KEY)){const rows=(restored[key]??[]) as {id:string}[];const old=(current[key]??[]) as {id:string}[];const ids=new Set(old.map(r=>r.id));Object.assign(merged,{[key]:[...old,...rows.filter(r=>!ids.has(r.id))]});}saveGuestFarm(merged);}

export const guestFarmQueryOptions = queryOptions({ queryKey: ['guest-farm-records'], queryFn: readGuestFarm, staleTime: 0, networkMode: 'always' });