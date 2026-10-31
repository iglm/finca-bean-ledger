import { createContext, useContext, useState, type ReactNode } from 'react';
import type { FarmData } from '@/lib/farm-records';
import { typedRecords, type Parameter, type Budget, type Harvest, type Sale, type Expense, type LaborLog } from '@/lib/farm-v2';
import { actualLaborCost, budgetCost, estimated, harvestCost, harvestEquivalent, saleTotals, vigente } from '@/lib/farm-v2-calcs';
import { L, input } from './ledger-shared';
import { reconciledIds } from '@/lib/farm-v2-reconcile';

type Scope={finca:string;lote:string;year:number;month:string};
const Context=createContext<Scope>({finca:'',lote:'',year:2026,month:''});
export function V2Scope({data,children}:{data:FarmData;children:ReactNode}){
 const [finca,setFinca]=useState(data.fincas[0]?.id??'');const [lote,setLote]=useState('');const [year,setYear]=useState(new Date().getFullYear());const [month,setMonth]=useState('');
 return <Context.Provider value={{finca,lote,year,month}}><div className="mb-6 grid gap-3 border-b pb-4 sm:grid-cols-4 print:hidden"><L t="Finca"><select className={input} value={finca} onChange={e=>{setFinca(e.target.value);setLote('');}}><option value="">Elige una finca</option>{data.fincas.map(f=><option key={f.id} value={f.id}>{f.nombre}</option>)}</select></L><L t="Ámbito"><select className={input} value={lote} onChange={e=>setLote(e.target.value)}><option value="">Finca completa</option>{data.lotes.filter(l=>l.finca_id===finca).map(l=><option key={l.id} value={l.id}>{l.nombre}</option>)}</select></L><L t="Año"><input className={input} type="number" value={year} min="1900" max="2200" onChange={e=>setYear(Number(e.target.value))}/></L><L t="Periodo"><select className={input} value={month} onChange={e=>setMonth(e.target.value)}><option value="">Año {year}</option>{Array.from({length:12},(_,i)=><option key={i} value={String(i+1).padStart(2,'0')}>{new Date(year,i,1).toLocaleDateString('es-CO',{month:'long'})} de {year}</option>)}</select></L></div>{children}</Context.Provider>;
}
export function useV2(data:FarmData){
 const context=useContext(Context);const s={...context,finca:context.finca||data.fincas[0]?.id||''};const period=`${s.year}${s.month?`-${s.month}`:''}`;
 const lots=data.lotes.filter(l=>l.finca_id===s.finca&&(!s.lote||l.id===s.lote));const area=lots.reduce((sum,l)=>sum+l.area_ha,0);
 const records=<T extends {finca_id:string;lote_id?:string|null;fecha?:string}>(tipo:Parameters<typeof typedRecords>[1])=>typedRecords<T>(data.v2,tipo).filter(r=>r.finca_id===s.finca&&(!s.lote||r.lote_id===s.lote)&&(!r.fecha||r.fecha.startsWith(period)));
 const parameters=typedRecords<Parameter>(data.v2,'parametros_finca');const p=vigente(parameters,s.finca,s.month?`${s.year}-${s.month}-31`:`${s.year}-12-31`);
 const budgets=typedRecords<Budget>(data.v2,'presupuestos_labores').filter(b=>b.finca_id===s.finca&&b.lote_id===(s.lote||null)&&b.anio===s.year);const budget=budgets[0];
  const passes=records<Harvest>('pases_cosecha'),sales=records<Sale>('ventas_tiquetes'),expenses=records<Expense>('gastos_finca'),logs=records<LaborLog>('bitacora_labores');
  const legacyMatch=(r:{lote_id?:string|null|undefined;fecha:string})=>r.fecha.startsWith(period)&&lots.some(l=>l.id===r.lote_id);
  const linked=new Set<string|null|undefined>([...logs,...expenses].map(r=>r.movimiento_id).filter(Boolean));reconciledIds(data).forEach(id=>linked.add(id));
  const legacyExpenses=data.movs.filter(m=>m.tipo==='egreso'&&legacyMatch(m)&&!linked.has(m.id)).reduce((sum,m)=>sum+m.valor,0);
  const legacyActivities=data.acts.filter(a=>legacyMatch(a)&&!linked.has(a.id)).reduce((sum,a)=>sum+a.costo,0);
  const legacyCollection=data.recoleccion.filter(r=>legacyMatch(r)&&!linked.has(r.id)).reduce((sum,r)=>sum+r.kilos*r.tarifa_kg,0);
  // Registros sin lote asignado: cuentan en el costo real aunque no entren al desglose por lote.
  const lotIds=new Set(data.lotes.filter(l=>l.finca_id===s.finca).map(l=>l.id));
  const sinLote=(r:{lote_id?:string|null|undefined})=>!r.lote_id||!lotIds.has(r.lote_id);
  const allPeriod=<T extends {finca_id:string;lote_id?:string|null;fecha?:string}>(tipo:Parameters<typeof typedRecords>[1])=>typedRecords<T>(data.v2,tipo).filter(r=>r.finca_id===s.finca&&(!r.fecha||r.fecha.startsWith(period))&&sinLote(r));
  const logsSinLote=allPeriod<LaborLog>('bitacora_labores'),passesSinLote=allPeriod<Harvest>('pases_cosecha'),expensesSinLote=allPeriod<Expense>('gastos_finca');
  const legacySinLoteMatch=(r:{id:string;lote_id?:string|null|undefined;fecha:string})=>r.fecha.startsWith(period)&&sinLote(r)&&!linked.has(r.id);
  const legacyExpensesSinLote=data.movs.filter(m=>m.tipo==='egreso'&&legacySinLoteMatch(m)).reduce((sum,m)=>sum+m.valor,0);
  const legacyActivitiesSinLote=data.acts.filter(legacySinLoteMatch).reduce((sum,a)=>sum+a.costo,0);
  const legacyCollectionSinLote=data.recoleccion.filter(legacySinLoteMatch).reduce((sum,r)=>sum+r.kilos*r.tarifa_kg,0);
  const sinLoteV2Cost=logsSinLote.reduce((sum,r)=>sum+actualLaborCost(r),0)+passesSinLote.reduce((sum,r)=>sum+harvestCost(r),0)+expensesSinLote.reduce((sum,r)=>sum+r.monto,0);
  const sinLoteCost=sinLoteV2Cost+legacyExpensesSinLote+legacyActivitiesSinLote+legacyCollectionSinLote;
  // Con la finca completa los registros sin lote ya están en logs/passes/expenses; con un lote elegido se suman aparte para que ninguno quede por fuera.
  const totalCost=logs.reduce((sum,r)=>sum+actualLaborCost(r),0)+passes.reduce((sum,r)=>sum+harvestCost(r),0)+expenses.reduce((sum,r)=>sum+r.monto,0)+legacyExpenses+legacyActivities+legacyCollection+legacyExpensesSinLote+legacyActivitiesSinLote+legacyCollectionSinLote+(s.lote?sinLoteV2Cost:0);
  const estimatedLoads=p?estimated(lots,p.curva,s.year):null;
  const allPasses=s.lote?[...passes,...passesSinLote]:passes;
   const collection=data.recoleccion.filter(r=>legacyMatch(r)||(!s.lote&&r.fecha.startsWith(period)&&(!r.lote_id||!data.lotes.some(l=>l.id===r.lote_id))));
   const cherries=[...allPasses,...collection];
   const harvested=cherries.length||p?harvestEquivalent(cherries,lots,p?.factor??5):null;const factorUsado=p?.factor??5;
  const processed=data.beneficio.filter(b=>b.proceso==='Secado'&&legacyMatch({fecha:b.fecha_inicio,lote_id:b.lote_id})).reduce((sum,b)=>sum+b.kg_salida,0);
  const netSales=sales.reduce((sum,r)=>sum+saleTotals(r).neto,0);
  return {...s,period,lots,area,records,parameters,p,budget,passes,sales,expenses,logs,totalCost,sinLoteCost,estimatedLoads,harvested,processed,netSales,legacyExpenses,legacyActivities,legacyCollection,factorUsado,budgetTotal:budget&&p?budgetCost(budget,area,p.jornal):null};
}