import { z } from 'zod';
import source from './labor-catalogue.json';

const number = z.number().finite().nonnegative();
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const scope = { finca_id: z.string().uuid(), lote_id: z.string().uuid().nullable().default(null) };
export const parameterSchema = z.object({ finca_id: z.string().uuid(), fecha: date, fuente: z.string().min(1), jornal: number, precio_carga: number, factor: z.number().positive().default(5), densidad_min: number.default(7500), densidad_max: number.default(10000), distribucion: z.array(number.max(100)).length(12).refine(a => Math.abs(a.reduce((s,v)=>s+v,0)-100)<0.001,'La distribución debe sumar 100 %.'), saldo_inicial: z.number().finite(), umbral: number.default(2000000), caida: number.max(100).default(40), curva: z.array(number).min(7), ciclo: z.number().int().min(1).max(20).default(7), expansion_ha: number.default(0) });
export const harvestSchema = z.object({ ...scope, lote_id: z.string().uuid(), fecha: date, tipo: z.enum(['Mitaca','Pico','Repase','Sanitario']), kilos: z.number().positive(), tarifa: number, responsable: z.string().min(1), personas: z.array(z.object({ nombre: z.string().min(1), kilos: z.number().positive(), tarifa: number })).default([]), origen_id: z.string().uuid().nullable().default(null) }).refine(v => !v.personas.length || Math.abs(v.personas.reduce((s,p)=>s+p.kilos,0)-v.kilos)<0.01,'Los kilos por persona deben coincidir con el total del pase.');
export const saleSchema = z.object({ ...scope, fecha: date, numero: z.string().min(1), comprador: z.string().min(1), tipo: z.enum(['CPS','Especial','Pasilla']), kilos: z.number().positive(), factor_trilla: z.number().positive(), base: number, bonificacion: number, deducciones: number, unidad_venta: z.enum(['kg','arrobas','cargas']).default('kg'), cantidad: number.optional() });
export const expenseSchema = z.object({ ...scope, fecha: date, rubro: z.string().min(1), detalle: z.string(), beneficiario: z.string(), monto: z.number().positive(), movimiento_id: z.string().uuid().nullable().default(null) });
export const laborDefinitionSchema = z.object({ codigo: z.string().min(1), fase: z.number().int().min(1).max(5), nombre: z.string().min(1), frecuencia_sugerida: z.string(), frecuencia: z.number().int().min(0).max(12), jornales_ha: number, insumos_ha: number, sugerencia: z.string(), fuente: z.string(), meses: z.array(z.number().int().min(1).max(12)).max(12), norma: z.number().positive().nullable(), norma_tipo: z.enum(['cantidad_por_jornal','jornales_por_unidad']), unidad: z.string().min(1), rubro: z.string().min(1) });
export const budgetSchema = z.object({ ...scope, anio: z.number().int().min(1900).max(2200), modo: z.enum(['establecido','nuevo']), labores: z.array(laborDefinitionSchema) });
export const laborLogSchema = z.object({ ...scope, fecha: date, codigo: z.string().min(1), nombre: z.string().min(1), rubro: z.string().min(1), cantidad: number, unidad: z.string().min(1), jornales: number, responsable: z.string().min(1), modalidad: z.enum(['Jornal','Destajo']), jornal_vigente: number, destajo: number.default(0), insumos: number.default(0), norma: z.number().positive().nullable(), norma_tipo: z.enum(['cantidad_por_jornal','jornales_por_unidad']), fitosanitaria: z.boolean(), producto: z.string(), dosis: z.string(), carencia: date.nullable(), movimiento_id: z.string().uuid().nullable().default(null), origen_id: z.string().uuid().nullable().default(null) }).refine(v=>!v.fitosanitaria||(v.producto.trim()&&v.dosis.trim()&&v.carencia),'Producto, dosis y fecha de carencia son obligatorios.');
export const floweringSchema = z.object({ ...scope, lote_id: z.string().uuid(), fecha: date, intensidad: number.max(100) });
export const renewalSchema = z.object({ ...scope, lote_id: z.string().uuid(), anio: z.number().int().min(1900).max(2200), accion: z.enum(['ninguna','zoca','siembra']) });
export const V2_SCHEMAS = { parametros_finca: parameterSchema, pases_cosecha: harvestSchema, ventas_tiquetes: saleSchema, gastos_finca: expenseSchema, presupuestos_labores: budgetSchema, bitacora_labores: laborLogSchema, floraciones: floweringSchema, renovaciones: renewalSchema };
export type Parameter = z.infer<typeof parameterSchema>;
export type Harvest = z.infer<typeof harvestSchema>;
export type Sale = z.infer<typeof saleSchema>;
export type Expense = z.infer<typeof expenseSchema>;
export type Labor = z.infer<typeof laborDefinitionSchema>;
export type Budget = z.infer<typeof budgetSchema>;
export type LaborLog = z.infer<typeof laborLogSchema>;
export type Flowering = z.infer<typeof floweringSchema>;
export type Renewal = z.infer<typeof renewalSchema>;
export type V2Record = { id: string; tipo: keyof typeof V2_SCHEMAS; datos: Record<string, any> };
export const defaultCurve = [0,0,12,24,26,22,15];
export const defaultDistribution = [0,0,0,0,25,0,0,0,0,25,37.5,12.5];
export const catalogue: Labor[] = source.map(row=>laborDefinitionSchema.parse(row));
export const maintenanceAmendment: Labor = { codigo:'EXT01', fase:3, nombre:'Enmiendas de sostenimiento', frecuencia_sugerida:'Según análisis de suelo', frecuencia:0, jornales_ha:0, insumos_ha:0, sugerencia:'Definir con el análisis de suelo y asesoría técnica.', fuente:'Extensión solicitada; valores pendientes de definir', meses:[], norma:null, norma_tipo:'cantidad_por_jornal', unidad:'ha', rubro:'M03' };
export function typedRecords<T>(records: V2Record[] | undefined, tipo: keyof typeof V2_SCHEMAS): (T & { id: string })[] {
  return (records ?? []).filter(r=>r.tipo===tipo).flatMap(r=>{ const parsed=V2_SCHEMAS[tipo].safeParse(r.datos); return parsed.success ? [{...parsed.data,id:r.id} as unknown as T & {id:string}] : []; });
}