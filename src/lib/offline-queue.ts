// Cola local de cambios hechos sin internet y copia de los datos para trabajar offline.
import { supabase } from '@/integrations/supabase/client';
import type { FarmData } from './farm-records';

export type QueuedOp =
  | { op: 'add'; table: string; id: string; values: unknown }
  | { op: 'update'; table: string; id: string; values: unknown }
  | { op: 'delete'; table: string; id: string };

const QUEUE = 'finca-cola-offline:';
const CACHE = 'finca-datos-offline:';

export const TABLE_KEY: Record<string, keyof FarmData> = {
  registros_v2:'v2',
  movimientos: 'movs', actividades: 'acts', fincas: 'fincas', lotes: 'lotes', historial_agronomico: 'historial',
  recolectores: 'recolectores', recoleccion_diaria: 'recoleccion', liquidaciones: 'liquidaciones', calidad_cafe: 'calidad',
  beneficio_secado: 'beneficio', cuentas_por_pagar: 'cuentas', presupuestos: 'presupuestos', inventario_insumos: 'insumos',
  movimientos_insumo: 'movInsumos', dosis_insumos: 'dosis', planificador_labores: 'planes', lluvias: 'lluvias', cosechas: 'cosechas',
};

export async function currentUserId(): Promise<string | null> {
  const { data } = await supabase.auth.getSession();
  return data.session?.user.id ?? null;
}

export const isOfflineId = (id: string) => id.startsWith('offline-');
export const isNetworkError = (e: unknown) => typeof navigator !== 'undefined' && (!navigator.onLine || e instanceof TypeError);

export function readQueue(uid: string): QueuedOp[] {
  try { return JSON.parse(localStorage.getItem(QUEUE + uid) ?? '[]'); } catch { return []; }
}
export function writeQueue(uid: string, q: QueuedOp[]) {
  localStorage.setItem(QUEUE + uid, JSON.stringify(q));
  window.dispatchEvent(new Event('finca-cola'));
}

/** Agrega un cambio a la cola, fusionándolo con altas aún no enviadas. */
export function pushOp(q: QueuedOp[], op: QueuedOp): QueuedOp[] {
  if (q.some(x=>x.op==='add'&&x.id===op.id&&x.table===op.table)) {
    if (op.op === 'delete') return q.filter((x) => x.id !== op.id);
    if (op.op === 'update') return q.map((x) => (x.id === op.id && x.op === 'add' ? { ...x, values: op.values } : x));
  }
  if (op.op === 'update') return [...q.filter((x) => !(x.op === 'update' && x.id === op.id)), op];
  if (op.op === 'delete') return [...q.filter((x) => !(x.op === 'update' && x.id === op.id)), op];
  return [...q, op];
}

/** Aplica la cola sobre los datos para mostrar los cambios pendientes. */
export function applyQueue(data: FarmData, q: QueuedOp[]): FarmData {
  const out: any = { ...data };
  for (const op of q) {
    const key = TABLE_KEY[op.table];
    if (!key) continue;
    const rows: any[] = out[key] ?? [];
    if (op.op === 'add') out[key] = [{ ...(op.values as object), id: op.id, pendiente: true }, ...rows];
    else if (op.op === 'update') out[key] = rows.map((r) => (r.id === op.id ? { ...r, ...(op.values as object), pendiente: true } : r));
    else out[key] = rows.filter((r) => r.id !== op.id);
  }
  return out;
}

export function saveCache(uid: string, data: FarmData) { try { localStorage.setItem(CACHE + uid, JSON.stringify(data)); } catch { /* sin espacio */ } }
export function readCache(uid: string): FarmData | null {
  try { const v = localStorage.getItem(CACHE + uid); return v ? JSON.parse(v) : null; } catch { return null; }
}
export function clearCache(uid: string) { localStorage.removeItem(CACHE + uid); }
