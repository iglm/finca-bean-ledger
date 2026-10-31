import { z } from 'zod';
import { V2_SCHEMAS, type V2Record } from './farm-v2';

const fecha = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const num = z.number().nonnegative();
const uuidOpt = z.string().uuid().nullable().optional();

export const movementSchema = z.object({ fecha, tipo: z.enum(['ingreso', 'egreso']), categoria: z.string().min(1), descripcion: z.string(), valor: z.number().positive(), lote_id: uuidOpt, adjunto_url: z.string().nullable().optional() });
export const activitySchema = z.object({ fecha, actividad: z.string().min(1), lote: z.string(), lote_id: uuidOpt, trabajadores: num, jornales: num, cantidad: num, unidad: z.string().min(1), costo: num });
export const fincaSchema = z.object({ nombre: z.string().min(1), ubicacion: z.string(), caficultor:z.string().optional(), municipio:z.string().optional(), altitud:num.optional() });
export const loteSchema = z.object({ finca_id: uuidOpt, nombre: z.string().min(1), variedad: z.string(), densidad_arboles: num, edad_anios: num, area_ha: num, anio_siembra:z.number().int().nullable().optional(), renovacion:z.string().optional(), estado:z.string().optional(), factor_cereza_cps:z.number().positive().nullable().optional() });
export const historialSchema = z.object({ lote_id: z.string().uuid(), fecha, tipo: z.string().min(1), descripcion: z.string() });
export const recolectorSchema = z.object({ nombre: z.string().min(1), tarifa_kg: num, activo: z.boolean() });
export const recoleccionSchema = z.object({ recolector_id: z.string().uuid(), lote_id: uuidOpt, fecha, kilos: num, tarifa_kg: num });
export const liquidacionSchema = z.object({ recolector_id: z.string().uuid(), semana_inicio: fecha, semana_fin: fecha, total_kilos: num, total_pagar: num, pagada: z.boolean() });
export const calidadSchema = z.object({ lote_id: uuidOpt, fecha, pct_verde: num.max(100), pct_brocado: num.max(100), pct_pasilla: num.max(100), pct_otros:num.max(100).default(0) }).refine(v=>v.pct_verde+v.pct_brocado+v.pct_pasilla+v.pct_otros<=100,'La suma de verde, brocado, pasilla y otros no puede superar 100 %.');
export const beneficioSchema = z.object({ lote_id: uuidOpt, fecha_inicio: fecha, fecha_fin: fecha.nullable().optional(), proceso: z.string().min(1), kg_entrada: num, kg_salida: num, notas: z.string(), humedad_inicial:num.max(100).nullable().optional(),humedad_final:num.max(100).nullable().optional() });
export const v2Schema = z.object({tipo:z.enum(Object.keys(V2_SCHEMAS) as [keyof typeof V2_SCHEMAS,...(keyof typeof V2_SCHEMAS)[]]),datos:z.unknown()}).transform(v=>({tipo:v.tipo,datos:V2_SCHEMAS[v.tipo].parse(v.datos)}));
export const cuentaSchema = z.object({ proveedor: z.string().min(1), descripcion: z.string(), valor: num, fecha_vencimiento: fecha.nullable().optional(), pagada: z.boolean() });
export const presupuestoSchema = z.object({ categoria: z.string().min(1), mes: z.string().regex(/^\d{4}-\d{2}$/), valor: num });
export const insumoSchema = z.object({ nombre: z.string().min(1), unidad: z.string().min(1), stock: num, stock_minimo: num });
export const movInsumoSchema = z.object({ insumo_id: z.string().uuid(), fecha, tipo: z.enum(['entrada', 'salida']), cantidad: z.number().positive(), nota: z.string() });
export const dosisSchema = z.object({ insumo_id: z.string().uuid(), lote_id: uuidOpt, fecha, dosis_por_arbol: num });
export const planSchema = z.object({ lote_id: uuidOpt, fecha_programada: fecha, labor: z.string().min(1), estado: z.enum(['pendiente', 'hecha']) });
export const lluviaSchema = z.object({ fecha, mm: num, lote_id: uuidOpt });
export const cosechaSchema = z.object({ nombre: z.string().min(1), fecha_inicio: fecha, fecha_fin: fecha.nullable().optional(), cerrada: z.boolean(), notas: z.string() });
export const configSchema = z.object({ tarifa_jornal: num, precio_arroba: num });

export type Mov = z.infer<typeof movementSchema> & { id: string };
export type Act = z.infer<typeof activitySchema> & { id: string };
export type Finca = z.infer<typeof fincaSchema> & { id: string };
export type Lote = z.infer<typeof loteSchema> & { id: string };
export type Historial = z.infer<typeof historialSchema> & { id: string };
export type Recolector = z.infer<typeof recolectorSchema> & { id: string };
export type Recoleccion = z.infer<typeof recoleccionSchema> & { id: string };
export type Liquidacion = z.infer<typeof liquidacionSchema> & { id: string };
export type Calidad = z.infer<typeof calidadSchema> & { id: string };
export type Beneficio = z.infer<typeof beneficioSchema> & { id: string };
export type Cuenta = z.infer<typeof cuentaSchema> & { id: string };
export type Presupuesto = z.infer<typeof presupuestoSchema> & { id: string };
export type Insumo = z.infer<typeof insumoSchema> & { id: string };
export type MovInsumo = z.infer<typeof movInsumoSchema> & { id: string };
export type Dosis = z.infer<typeof dosisSchema> & { id: string };
export type Plan = z.infer<typeof planSchema> & { id: string };
export type Lluvia = z.infer<typeof lluviaSchema> & { id: string };
export type Cosecha = z.infer<typeof cosechaSchema> & { id: string };
export type Config = z.infer<typeof configSchema>;

export type FarmData = {
  v2?: V2Record[];
  movs: Mov[]; acts: Act[]; fincas: Finca[]; lotes: Lote[]; historial: Historial[];
  recolectores: Recolector[]; recoleccion: Recoleccion[]; liquidaciones: Liquidacion[];
  calidad: Calidad[]; beneficio: Beneficio[]; cuentas: Cuenta[]; presupuestos: Presupuesto[];
  insumos: Insumo[]; movInsumos: MovInsumo[]; dosis: Dosis[]; planes: Plan[]; lluvias: Lluvia[];
  cosechas: Cosecha[]; config: Config; rol: string; miembros: { id: string; email: string; member_id: string | null }[];
};
