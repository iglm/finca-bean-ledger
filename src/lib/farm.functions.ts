import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import {
  movementSchema, activitySchema, fincaSchema, loteSchema, historialSchema, recolectorSchema,
  recoleccionSchema, liquidacionSchema, calidadSchema, beneficioSchema, cuentaSchema, presupuestoSchema,
  insumoSchema, movInsumoSchema, dosisSchema, planSchema, lluviaSchema, cosechaSchema, configSchema,
   type FarmData, type Mov, type Act, v2Schema,
} from './farm-records';

const TABLES = {
  registros_v2: v2Schema,
  movimientos: movementSchema,
  actividades: activitySchema,
  fincas: fincaSchema,
  lotes: loteSchema,
  historial_agronomico: historialSchema,
  recolectores: recolectorSchema,
  recoleccion_diaria: recoleccionSchema,
  liquidaciones: liquidacionSchema,
  calidad_cafe: calidadSchema,
  beneficio_secado: beneficioSchema,
  cuentas_por_pagar: cuentaSchema,
  presupuestos: presupuestoSchema,
  inventario_insumos: insumoSchema,
  movimientos_insumo: movInsumoSchema,
  dosis_insumos: dosisSchema,
  planificador_labores: planSchema,
  lluvias: lluviaSchema,
  cosechas: cosechaSchema,
} as const;
export type TableName = keyof typeof TABLES;
const tableEnum = z.enum(Object.keys(TABLES) as [TableName, ...TableName[]]);

type Client = { from: (t: string) => any; rpc: (f: string) => any };

/** Cuenta dueña de los datos: la propia, o la del propietario si el usuario fue invitado como mayordomo. */
async function ownerOf(supabase: Client, userId: string): Promise<{ owner: string; miembro: boolean }> {
  const { data } = await supabase.rpc('aceptar_invitacion');
  return data ? { owner: data as string, miembro: true } : { owner: userId, miembro: false };
}

async function fetchAll(supabase: Client, table: string, userId: string, orderCol = 'fecha') {
  const rows: any[] = [];
  for (let start = 0; ; start += 1000) {
    const { data, error } = await supabase.from(table).select('*').eq('user_id', userId).order(orderCol, { ascending: false }).order('id').range(start, start + 999);
    if (error) throw new Error(`No se pudieron cargar los registros de ${table}.`);
    rows.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }
  return rows;
}

export const getFarmData = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }): Promise<FarmData> => {
  const s = context.supabase as Client;
  const { owner: uid, miembro } = await ownerOf(s, context.userId);
   const [movs, acts, fincas, lotes, historial, recolectores, recoleccion, liquidaciones, calidad, beneficio, cuentas, presupuestos, insumos, movInsumos, dosis, planes, lluvias, cosechas, configRes, rolesRes, v2] = await Promise.all([
    fetchAll(s, 'movimientos', uid),
    fetchAll(s, 'actividades', uid),
    fetchAll(s, 'fincas', uid, 'created_at'),
    fetchAll(s, 'lotes', uid, 'created_at'),
    fetchAll(s, 'historial_agronomico', uid),
    fetchAll(s, 'recolectores', uid, 'created_at'),
    fetchAll(s, 'recoleccion_diaria', uid),
    fetchAll(s, 'liquidaciones', uid, 'semana_inicio'),
    fetchAll(s, 'calidad_cafe', uid),
    fetchAll(s, 'beneficio_secado', uid, 'fecha_inicio'),
    fetchAll(s, 'cuentas_por_pagar', uid, 'created_at'),
    fetchAll(s, 'presupuestos', uid, 'mes'),
    fetchAll(s, 'inventario_insumos', uid, 'created_at'),
    fetchAll(s, 'movimientos_insumo', uid),
    fetchAll(s, 'dosis_insumos', uid),
    fetchAll(s, 'planificador_labores', uid, 'fecha_programada'),
    fetchAll(s, 'lluvias', uid),
    fetchAll(s, 'cosechas', uid, 'fecha_inicio'),
    s.from('configuracion').select('tarifa_jornal, precio_arroba').eq('user_id', uid).maybeSingle(),
    s.from('miembros_finca').select('id, email, member_id').eq('owner_id', uid).order('created_at'),
     fetchAll(s, 'registros_v2', uid, 'created_at'),
  ]);
  return {
     v2,
    movs: movs.map((r) => ({ ...r, tipo: movementSchema.shape.tipo.parse(r.tipo) })) as Mov[],
    acts: acts as Act[],
    fincas, lotes, historial, recolectores, recoleccion, liquidaciones, calidad, beneficio, cuentas,
    presupuestos, insumos, movInsumos, dosis, planes, lluvias, cosechas,
    config: { tarifa_jornal: Number(configRes.data?.tarifa_jornal ?? 0), precio_arroba: Number(configRes.data?.precio_arroba ?? 0) },
    rol: miembro ? 'mayordomo' : 'propietario',
    miembros: miembro ? [] : (rolesRes.data ?? []),
  };
});

export const addRecord = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
   .inputValidator((input) => z.object({ table: tableEnum, values: z.unknown(), id:z.string().uuid().optional() }).parse(input))
  .handler(async ({ data, context }) => {
    const values = TABLES[data.table].parse(data.values);
     const s=context.supabase as Client;
     const owner=(await ownerOf(s,context.userId)).owner;
     if(data.id){const previous=await s.from(data.table).select('id').eq('id',data.id).eq('user_id',owner).maybeSingle();if(previous.error)throw new Error('No se pudo comprobar el registro.');if(previous.data)return previous.data;}
     const result = await s.from(data.table).insert({ ...values, ...(data.id?{id:data.id}:{}), user_id: owner }).select('id').single();
    if (result.error) throw new Error('No se pudo guardar el registro.');
    return result.data;
  });

export const updateRecord = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ table: tableEnum, id: z.string().uuid(), values: z.unknown() }).parse(input))
  .handler(async ({ data, context }) => {
    const values = TABLES[data.table].parse(data.values);
    const result = await (context.supabase as Client).from(data.table).update(values).eq('id', data.id).eq('user_id', (await ownerOf(context.supabase as Client, context.userId)).owner).select('id');
    if (result.error || !result.data?.length) throw new Error('No se pudo actualizar el registro.');
    return { success: true };
  });

export const deleteRecord = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ table: tableEnum, id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    const result = await (context.supabase as Client).from(data.table).delete().eq('id', data.id).eq('user_id', (await ownerOf(context.supabase as Client, context.userId)).owner).select('id');
    if (result.error || !result.data?.length) throw new Error('No se pudo eliminar el registro. Solo el propietario puede eliminar.');
    return { success: true };
  });

export const saveConfig = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((input) => configSchema.parse(input))
  .handler(async ({ data, context }) => {
    const result = await (context.supabase as Client).from('configuracion').upsert({ ...data, user_id: context.userId }, { onConflict: 'user_id' }).select('id');
    if (result.error) throw new Error('No se pudo guardar la configuración.');
    return { success: true };
  });

export const invitarMiembro = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ email: z.string().trim().toLowerCase().email().max(255) }).parse(input))
  .handler(async ({ data, context }) => {
    const s = context.supabase as Client;
    if ((await ownerOf(s, context.userId)).miembro) throw new Error('Solo el propietario puede invitar.');
    if (data.email === String(context.claims?.email ?? '').toLowerCase()) throw new Error('No puedes invitarte a ti mismo.');
    const r = await s.from('miembros_finca').insert({ owner_id: context.userId, email: data.email });
    if (r.error) throw new Error(r.error.code === '23505' ? 'Ese correo ya fue invitado.' : 'No se pudo enviar la invitación.');
    return { success: true };
  });

export const quitarMiembro = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    const r = await (context.supabase as Client).from('miembros_finca').delete().eq('id', data.id).eq('owner_id', context.userId).select('id');
    if (r.error || !r.data?.length) throw new Error('No se pudo quitar el acceso.');
    return { success: true };
  });
