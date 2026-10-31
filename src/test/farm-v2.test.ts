import { describe,it,expect } from 'vitest';
import { actualLaborCost,audit,budgetCost,cashFlow,density,estimated,harvestCost,harvestEquivalent,kgConversions,profitability,saleSummary,saleTotals,variance,milestones,cycleIndicators } from '@/lib/farm-v2-calcs';
import { catalogue,defaultCurve,defaultDistribution,parameterSchema,harvestSchema,laborLogSchema } from '@/lib/farm-v2';
import { calidadSchema } from '@/lib/farm-records';
import { createBackup,backupToFarm } from '@/lib/farm-backup';
import { emptyGuestFarm } from '@/lib/guest-farm';
const fid='11111111-1111-4111-8111-111111111111',lid='22222222-2222-4222-8222-222222222222';
const fertilizerLabor=catalogue.find(l=>l.codigo==='L12');
if(!fertilizerLabor)throw new Error('Missing source fertilizer');
const testSale={finca_id:fid,lote_id:lid,fecha:'2026-10-30',numero:'T1',comprador:'Cooperativa',factor_trilla:90,bonificacion:100000,deducciones:50000,tipo:'CPS' as const,kilos:125,base:2000000,unidad_venta:'kg' as const};
const p=parameterSchema.parse({finca_id:fid,fecha:'2026-01-01',fuente:'Prueba',jornal:70000,precio_carga:2150000,factor:5,distribucion:defaultDistribution,curva:defaultCurve,saldo_inicial:0});
describe('Reglas de Hoja Cafetera corregida',()=>{
 it('a new 100 kg cherry pass adds 20 kg CPS at factor 5, independently of processed output',()=>{const passes=[{lote_id:lid,kilos:200}];expect(harvestEquivalent(passes,[{id:lid}],5)).toBe(40);expect(harvestEquivalent([...passes,{lote_id:lid,kilos:100}],[{id:lid}],5)).toBe(60);});
 it('margen del ciclo es neto sobre ingresos sin sumar saldo inicial',()=>{expect(cycleIndicators([{income:100,cost:60}],-20).margin).toBe(40);});
 it('125 kg son 1 carga y 10 arrobas',()=>expect(kgConversions(125)).toEqual({kg:125,arrobas:10,cargas:1}));
 it('la densidad se pondera por área',()=>expect(density([{area_ha:1,densidad_arboles:10000},{area_ha:3,densidad_arboles:6000}],7500,10000).value).toBe(7000));
 it('curva edad 4 produce 26 cargas por ha',()=>expect(estimated([{area_ha:2,edad_anios:4}],defaultCurve,2026)).toBe(52));
 it('fertilización 2 genera exactamente 2 pagos',()=>{const l={...fertilizerLabor,meses:[3,9]};const b={finca_id:fid,lote_id:null,anio:2026,modo:'establecido' as const,labores:[l]};const flow=cashFlow(b,8,p,221450000);expect(flow.filter(r=>r.labor+r.inputs>0).map(r=>r.month)).toEqual([3,9]);expect(flow.reduce((s,r)=>s+r.labor+r.inputs,0)).toBe(budgetCost(b,8,p.jornal));expect(budgetCost(b,8,p.jornal)).toBe(23680000);});
 it('no acepta un tercer mes para frecuencia dos',()=>expect(()=>cashFlow({finca_id:fid,lote_id:null,anio:2026,modo:'establecido',labores:[{...fertilizerLabor,meses:[3,6,9]}]},8,p,0)).toThrow('exactamente 2'));
 it('B/C cambia con el precio de la carga',()=>{expect(profitability(10*2150000,10000000,1250,2150000).bc).toBe(2.15);expect(profitability(10*1000000,10000000,1250,1000000).bc).toBe(1);});
 it('separa CPS y pasilla en volumen y promedio',()=>{const base={finca_id:fid,lote_id:lid,fecha:'2026-10-30',numero:'1',comprador:'Cooperativa',factor_trilla:90,bonificacion:100000,deducciones:50000};const rows=[{...base,tipo:'CPS' as const,kilos:125,base:2000000},{...base,tipo:'Pasilla' as const,kilos:25,base:500000,bonificacion:0,unidad_venta:"kg" as const}];const summary=saleSummary(rows as Parameters<typeof saleSummary>[0]);expect(summary[0]?.kg).toBe(125);expect(summary[2]?.kg).toBe(25);expect(summary[0]?.precio_carga).toBe(2100000);expect(saleTotals(testSale).neto).toBe(2050000);});
 it('ITEC usa precisión completa y umbral 1,5',()=>{const r=audit({cantidad:5966,norma:1250,norma_tipo:'cantidad_por_jornal',jornales:7,jornal_vigente:70000});expect(r?.expected).toBe(4.7728);expect(r?.impact).toBeCloseTo(155904);expect(r?.rating).toBe('Regular');expect(audit({cantidad:1,norma:1,norma_tipo:'jornales_por_unidad',jornales:2.5,jornal_vigente:70000})?.rating).toBe('Normal');});
 it('calidad individual no supera 100',()=>expect(calidadSchema.safeParse({fecha:'2026-10-30',pct_verde:101,pct_brocado:0,pct_pasilla:0}).success).toBe(false));
 it('suma de calidad incluyendo otros no supera 100',()=>expect(calidadSchema.safeParse({fecha:'2026-10-30',pct_verde:40,pct_brocado:30,pct_pasilla:20,pct_otros:11}).success).toBe(false));
 it('variación ejecución menos presupuesto y umbrales',()=>{expect(variance(100,110).status).toBe('Amarillo');expect(variance(100,111).status).toBe('Rojo');expect(variance(100,80).value).toBe(-20);});
 it('pase concilia kilos y tarifas por recolector',()=>{const h=harvestSchema.parse({finca_id:fid,lote_id:lid,fecha:'2026-10-30',tipo:'Pico',responsable:'Lucas',kilos:100,tarifa:900,personas:[{nombre:'A',kilos:40,tarifa:800},{nombre:'B',kilos:60,tarifa:900}]});expect(harvestCost(h)).toBe(86000);expect(harvestSchema.safeParse({...h,kilos:101}).success).toBe(false);});
 it('carencia, dosis y producto son obligatorios en aplicación fitosanitaria',()=>expect(laborLogSchema.safeParse({finca_id:fid,lote_id:lid,fecha:'2026-10-30',codigo:'L1',nombre:'Aplicación',rubro:'M05',cantidad:1,unidad:'ha',jornales:1,responsable:'A',modalidad:'Jornal',jornal_vigente:70000,norma:null,norma_tipo:'cantidad_por_jornal',fitosanitaria:true,producto:'',dosis:'',carencia:null}).success).toBe(false));
 it('floración calcula pico a 224 días',()=>expect(milestones('2026-03-15').find(h=>h.name==='Pico de cosecha')?.date).toBe('2026-10-25'));
 it('respaldo excluye permisos y conserva registros',()=>{const d=emptyGuestFarm();d.fincas=[{id:fid,nombre:'Finca',ubicacion:'Vereda'}];d.miembros=[{id:lid,email:'private@example.test',member_id:null}];const restored=backupToFarm(createBackup(d));expect(restored.fincas[0]?.id).toBe(fid);expect(restored.miembros).toEqual([]);});
});describe('Ronda 2 · costo real',()=>{
 it('labor $100.000 + pase 100 kg a $800 con factor 5 = $180.000 y 0,16 cargas',()=>{
  const log=laborLogSchema.parse({finca_id:fid,lote_id:lid,fecha:'2026-10-30',codigo:'L12',nombre:'Labor',rubro:'M03',cantidad:1,unidad:'ha',jornales:0,responsable:'Ana',modalidad:'Destajo',jornal_vigente:0,destajo:100000,insumos:0,norma:null,norma_tipo:'cantidad_por_jornal',fitosanitaria:false,producto:'',dosis:'',carencia:null});
  const pase=harvestSchema.parse({finca_id:fid,lote_id:lid,fecha:'2026-10-30',tipo:'Pico',kilos:100,tarifa:800,responsable:'Ana'});
  const cost=actualLaborCost(log)+harvestCost(pase);const kg=pase.kilos/5;
  expect(cost).toBe(180000);expect(kg/125).toBeCloseTo(0.16);
  const r=profitability(0,cost,kg,0);expect(r.costCarga).toBeCloseTo(1125000);expect(r.costKg).toBe(9000);expect(r.costArroba).toBe(112500);
 });
});
