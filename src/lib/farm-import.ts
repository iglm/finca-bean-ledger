import { z } from 'zod';
import { BACKUP_SCHEMAS } from './farm-backup';
import { V2_SCHEMAS } from './farm-v2';
import type { FarmData } from './farm-records';
import type { TableName } from './farm.functions';
import { mensajeAmable } from './farm-errors';

export const FREE_MODEL = 'thinkingmachines/inkling:free';
export const FALLBACK_FREE_MODEL = 'google/gemma-4-31b-it:free';
export const isFreeModel = (model: string) => model === 'openrouter/free' || model.endsWith(':free');
export const IMPORT_SCHEMAS: Record<string,z.ZodType> = { ...Object.fromEntries(Object.entries(BACKUP_SCHEMAS).filter(([key]) => key !== 'registros_v2')), ...V2_SCHEMAS };
export const LABELS: Record<string, string> = { fincas:'Fincas', lotes:'Lotes', movimientos:'Ingresos y egresos', actividades:'Actividades', recolectores:'Recolectores', inventario_insumos:'Insumos', historial_agronomico:'Historial agronómico', recoleccion_diaria:'Recolección diaria', liquidaciones:'Liquidaciones', calidad_cafe:'Calidad del café', beneficio_secado:'Beneficio y secado', cuentas_por_pagar:'Cuentas por pagar', presupuestos:'Presupuesto mensual', movimientos_insumo:'Movimientos de insumos', dosis_insumos:'Dosis de insumos', planificador_labores:'Planificador', lluvias:'Lluvias', cosechas:'Cosechas', parametros_finca:'Parámetros', pases_cosecha:'Pases de cosecha', ventas_tiquetes:'Ventas', gastos_finca:'Gastos', presupuestos_labores:'Presupuesto de labores', bitacora_labores:'Labores e ITEC', floraciones:'Floraciones', renovaciones:'Renovaciones' };
export type Draft = { tipo: string; datos: Record<string, unknown>; id?: string };
export const draftsSchema = z.array(z.object({ tipo: z.string(), datos: z.record(z.string(), z.unknown()) })).max(200);
export function schemaGuide() {
  return Object.fromEntries(Object.entries(IMPORT_SCHEMAS).map(([name,schema])=>[name,z.toJSONSchema(schema,{io:'input',unrepresentable:'any'})]));
}
export const FIELD_LABELS:Record<string,string>={nombre:'Nombre',ubicacion:'Ubicación',finca_id:'Finca',lote_id:'Lote',recolector_id:'Recolector',insumo_id:'Insumo',variedad:'Variedad',densidad_arboles:'Densidad (árboles/ha)',edad_anios:'Edad (años)',area_ha:'Área (ha)',fecha:'Fecha',tipo:'Tipo',categoria:'Categoría',descripcion:'Descripción',valor:'Valor (COP)',monto:'Monto (COP)',kilos:'Kilos',tarifa:'Tarifa',responsable:'Responsable',rubro:'Rubro',detalle:'Detalle',beneficiario:'Beneficiario',actividad:'Actividad',lote:'Nombre del lote',trabajadores:'Trabajadores',jornales:'Jornales',cantidad:'Cantidad',unidad:'Unidad',costo:'Costo (COP)',pct_verde:'Verde (%)',pct_brocado:'Brocado (%)',pct_pasilla:'Pasilla (%)',pct_otros:'Otros (%)',fecha_inicio:'Fecha de inicio',fecha_fin:'Fecha de fin',semana_inicio:'Inicio de semana',semana_fin:'Fin de semana',fecha_vencimiento:'Fecha de vencimiento',fecha_programada:'Fecha programada',tarifa_kg:'Tarifa por kg (COP)',total_pagar:'Total a pagar (COP)',total_kilos:'Total de kilos',activo:'Activo',pagada:'Pagada',cerrada:'Cerrada',proceso:'Proceso',kg_entrada:'Kilos de entrada',kg_salida:'Kilos de salida',estado:'Estado',nota:'Nota',notas:'Notas',stock:'Existencias',stock_minimo:'Existencias mínimas',mes:'Mes',mm:'Lluvia (mm)',dosis_por_arbol:'Dosis por árbol',labor:'Labor',proveedor:'Proveedor',humedad_inicial:'Humedad inicial (%)',humedad_final:'Humedad final (%)'};
export const fieldLabel=(key:string)=>FIELD_LABELS[key]??key.replaceAll('_',' ').replace(/^./,c=>c.toUpperCase());
export function draftFields(draft:Draft){const properties=(schemaGuide()[draft.tipo] as {properties?:Record<string,unknown>}|undefined)?.properties??{};return Array.from(new Set([...Object.keys(properties),...Object.keys(draft.datos)]));}
export function draftError(draft: Draft): string {
  const schema = IMPORT_SCHEMAS[draft.tipo];
  if (!schema) return 'Tipo de registro desconocido.';
  const result = schema.safeParse(draft.datos);
  return result.success ? '' : mensajeAmable(result.error);
}
export function prepareDrafts(drafts: Draft[], data: FarmData) {
  const references: Record<string, { id: string; nombre: string }[]> = { finca_id:[...data.fincas], lote_id:[...data.lotes], recolector_id:[...data.recolectores], insumo_id:[...data.insumos] };
  const refKeys: Record<string,string> = {fincas:'finca_id',lotes:'lote_id',recolectores:'recolector_id',inventario_insumos:'insumo_id'};
  const assigned = drafts.map(d=>({...d,id:d.id ?? crypto.randomUUID(),datos:{...d.datos}}));
  const guide=schemaGuide();
  for(const d of assigned){const shape=guide[d.tipo] as {required?:string[];properties?:Record<string,{type?:string}>}|undefined;for(const key of shape?.required??[]){if(d.datos[key]===undefined&&shape?.properties?.[key]?.type==='string')d.datos[key]='';}}
  for (const d of assigned) {
    const ref = refKeys[d.tipo];
    if (ref && typeof d.datos['nombre'] === 'string') references[ref]?.push({id:d.id,nombre:d.datos['nombre']});
  }
  const normalize=(v:string)=>v.trim().toLocaleLowerCase('es');
  for (const d of assigned) for (const [key, rows] of Object.entries(references)) {
    const value=d.datos[key];
    if (typeof value !== 'string' || rows.some(r=>r.id===value)) continue;
    const matches=rows.filter(r=>normalize(r.nombre)===normalize(value));
    if(matches.length===1)d.datos[key]=matches[0]?.id;
  }
  return assigned;
}
export function validatedImport(drafts: Draft[], data: FarmData) {
  const prepared=prepareDrafts(drafts,data);
  const ids=new Set([...data.fincas,...prepared.filter(d=>d.tipo==='fincas')].map(d=>d.id));
  const lotIds=new Set([...data.lotes,...prepared.filter(d=>d.tipo==='lotes')].map(d=>d.id));
  const collectorIds=new Set([...data.recolectores,...prepared.filter(d=>d.tipo==='recolectores')].map(d=>d.id));
  const supplyIds=new Set([...data.insumos,...prepared.filter(d=>d.tipo==='inventario_insumos')].map(d=>d.id));
  const order=['fincas','lotes','recolectores','inventario_insumos'];
  return prepared.map(d=>{
    const schema=IMPORT_SCHEMAS[d.tipo];if(!schema)throw new Error('Tipo de registro desconocido.');
    const values=schema.parse(d.datos) as Record<string,unknown>;
    for(const [key,allowed] of Object.entries({finca_id:ids,lote_id:lotIds,recolector_id:collectorIds,insumo_id:supplyIds})) {
      const value=values[key];if(value && !allowed.has(String(value)))throw new Error(`No se encontró la referencia ${key}. Selecciona un registro de tu finca.`);
    }
    if(d.tipo==='lotes'&&!values['finca_id'])throw new Error('Cada lote debe pertenecer a una finca.');
    const isV2=d.tipo in V2_SCHEMAS;
    return {id:d.id,tipo:d.tipo,table:(isV2?'registros_v2':d.tipo) as TableName,values:isV2?{tipo:d.tipo,datos:values}:values};
  }).sort((a,b)=>{const rank=(t:string)=>order.includes(t)?order.indexOf(t):order.length;return rank(a.tipo)-rank(b.tipo);});
}