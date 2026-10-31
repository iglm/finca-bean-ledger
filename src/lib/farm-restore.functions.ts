import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { validateBackup } from './farm-backup';
export const restoreBackup=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((input:unknown)=>validateBackup(input)).handler(async({data,context})=>{
 const {data:member,error:memberError}=await context.supabase.rpc('aceptar_invitacion');if(memberError||member)throw new Error('Solo el propietario puede restaurar o importar datos.');
 const owned=new Set<string>();
 for(const [name,rows]of Object.entries(data.tables)){
  const ids=rows.map(r=>String(r['id']));
  if(ids.length){const result=await context.supabase.from(name as 'fincas').select('id,user_id').in('id',ids);if(result.error)throw new Error('No se pudo comprobar el respaldo.');for(const r of result.data??[])if(r.user_id===context.userId)owned.add(r.id);}
 }
 const idsByTable=new Map(Object.entries(data.tables).map(([t,rows])=>[t,new Set(rows.map(r=>String(r['id'])))]));
 const targets:Record<string,string>={finca_id:'fincas',lote_id:'lotes',recolector_id:'recolectores',insumo_id:'inventario_insumos',movimiento_id:'movimientos'};
 for(const rows of Object.values(data.tables))for(const row of rows){const values=row['datos']&&typeof row['datos']==='object'?row['datos'] as Record<string,unknown>:row;for(const [key,target]of Object.entries(targets)){const id=values[key];if(id&&!(idsByTable.get(target)?.has(String(id))||owned.has(String(id))))throw new Error('El respaldo tiene relaciones incompletas.');}}
 const {data:count,error}=await context.supabase.rpc('restore_farm_v2',{payload:data as never});if(error)throw new Error('No se pudo restaurar el respaldo. No se aplicaron cambios.');return {count:count??0};
});