import { describe,expect,it } from 'vitest';
import { renderHook } from '@testing-library/react';
import { V2Scope,useV2 } from '@/components/ledger-v2-context';
import { emptyGuestFarm } from '@/lib/guest-farm';
import { createBackup } from '@/lib/farm-backup';

const fid='11111111-1111-4111-8111-111111111111',lid='22222222-2222-4222-8222-222222222222',rid='33333333-3333-4333-8333-333333333333';
function fixture(){
 const data=emptyGuestFarm();const fecha=`${new Date().getFullYear()}-10-30`;
 data.fincas=[{id:fid,nombre:'Finca de prueba',ubicacion:''}];
 data.lotes=[{id:lid,finca_id:fid,nombre:'Alto',variedad:'Castillo',densidad_arboles:8000,edad_anios:4,area_ha:1,factor_cereza_cps:5}];
 data.recolectores=[{id:rid,nombre:'Ana',tarifa_kg:800,activo:true}];
 data.calidad=[{id:crypto.randomUUID(),lote_id:lid,fecha,pct_verde:80,pct_brocado:10,pct_pasilla:5,pct_otros:5}];
 data.v2=[{id:crypto.randomUUID(),tipo:'pases_cosecha',datos:{finca_id:fid,lote_id:lid,fecha,tipo:'Pico',kilos:200,tarifa:800,responsable:'Ana',personas:[]}}];
 return {data,fecha};
}
describe('Cosecha completa del Panel',()=>{
 it('100 kg de planilla aumentan CPS de 40 a 60 kg a factor 5',()=>{
  const {data,fecha}=fixture();const {result,rerender}=renderHook(()=>useV2(data),{wrapper:({children})=><V2Scope data={data}>{children}</V2Scope>});
  expect(result.current.harvested).toBe(40);
  data.recoleccion.push({id:crypto.randomUUID(),recolector_id:rid,lote_id:lid,fecha,kilos:100,tarifa_kg:800});rerender();
  expect(result.current.harvested).toBe(60);
 });
 it('100 kg de un pase aumentan CPS de 40 a 60 kg a factor 5',()=>{
  const {data,fecha}=fixture();const {result,rerender}=renderHook(()=>useV2(data),{wrapper:({children})=><V2Scope data={data}>{children}</V2Scope>});
  expect(result.current.harvested).toBe(40);
  data.v2?.push({id:crypto.randomUUID(),tipo:'pases_cosecha',datos:{finca_id:fid,lote_id:lid,fecha,tipo:'Pico',kilos:100,tarifa:800,responsable:'Ana',personas:[]}});rerender();
  expect(result.current.harvested).toBe(60);
 });
 it('all example rows validate and quality sums exactly 100 percent',()=>{
  const {data}=fixture();expect(()=>createBackup(data)).not.toThrow();
  const q=data.calidad[0];expect(q? q.pct_verde+q.pct_brocado+q.pct_pasilla+q.pct_otros:0).toBe(100);
 });
 it('excludes daily collection belonging to another finca or year',()=>{
  const {data,fecha}=fixture();const otherLot=crypto.randomUUID();
  data.lotes.push({...data.lotes[0],id:otherLot,finca_id:crypto.randomUUID(),nombre:'Otra finca',variedad:'Castillo',densidad_arboles:8000,edad_anios:4,area_ha:1});
  data.recoleccion=[{id:crypto.randomUUID(),recolector_id:rid,lote_id:otherLot,fecha,kilos:100,tarifa_kg:800},{id:crypto.randomUUID(),recolector_id:rid,lote_id:lid,fecha:'2025-10-30',kilos:100,tarifa_kg:800}];
  const {result}=renderHook(()=>useV2(data),{wrapper:({children})=><V2Scope data={data}>{children}</V2Scope>});
  expect(result.current.harvested).toBe(40);
 });
});