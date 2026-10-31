import { describe,it,expect,vi } from 'vitest';
import { createExcelWorkbook,readDocument,reportTotals,reportDrafts,exportPdf } from '@/lib/farm-documents';
import { emptyGuestFarm } from '@/lib/guest-farm';
import { validatedImport,prepareDrafts,draftError } from '@/lib/farm-import';
import { mensajeAmable } from '@/lib/farm-errors';

describe('Formatos humanos e informes',()=>{
  it('exports existing invalid quality without changing it or blocking Excel/PDF',async()=>{
   const data=emptyGuestFarm();data.calidad=[{id:'11111111-1111-4111-8111-111111111111',fecha:'2026-10-30',pct_verde:80,pct_brocado:50,pct_pasilla:50,pct_otros:0}];
   expect(reportDrafts(data).find(r=>r.tipo==='calidad_cafe')?.datos).toMatchObject({pct_verde:80,pct_brocado:50,pct_pasilla:50});
   const book=await createExcelWorkbook(data);expect(await book.xlsx.writeBuffer()).toBeTruthy();
   const originalCreate=URL.createObjectURL,originalRevoke=URL.revokeObjectURL;
   URL.createObjectURL=vi.fn(()=> 'blob:report');URL.revokeObjectURL=vi.fn();const click=vi.spyOn(HTMLAnchorElement.prototype,'click').mockImplementation(()=>{});
   try{await expect(exportPdf(data)).resolves.toBeUndefined();expect(click).toHaveBeenCalledOnce();}finally{click.mockRestore();URL.createObjectURL=originalCreate;URL.revokeObjectURL=originalRevoke;}
   expect(data.calidad[0]?.pct_brocado).toBe(50);
  });
 it('imports a Spanish activity template, ignores examples and preserves dd/mm/yyyy values',async()=>{
  const data=emptyGuestFarm();const book=await createExcelWorkbook(data,true);const sheet=book.getWorksheet('Actividades');if(!sheet)throw new Error('Missing activities');
  sheet.addRow({registro:'actividades',fecha:'31/10/2026',actividad:'Abonar',lote:'Alto',trabajadores:1,jornales:1,cantidad:2,unidad:'ha',costo:120000});
  const bytes=await book.xlsx.writeBuffer();const result=await readDocument(Object.assign(new File([], 'formatos.xlsx'), {arrayBuffer:async()=>bytes}));
  expect(result.drafts).toHaveLength(1);const rows=validatedImport(result.drafts,data);
  expect(rows[0]?.values).toMatchObject({actividad:'Abonar',lote:'Alto',costo:120000,fecha:'2026-10-31',cantidad:2});
  expect(book.getWorksheet('Planificador')?.getCell('E3').dataValidation.formulae).toEqual(['"pendiente,hecha"']);
 });
 it('keeps old internal-key Excel files readable',async()=>{
  const {default:ExcelJS}=await import('exceljs');const book=new ExcelJS.Workbook();const sheet=book.addWorksheet('Fincas');sheet.addRow(['tipo','nombre','ubicacion']);sheet.addRow(['fincas','El Porvenir','']);
  const bytes=await book.xlsx.writeBuffer();const result=await readDocument(Object.assign(new File([], 'viejo.xlsx'), {arrayBuffer:async()=>bytes}));expect(prepareDrafts(result.drafts,emptyGuestFarm())[0]?.datos['nombre']).toBe('El Porvenir');
 });
 it('quality sum 110 shows only the Spanish validation message',()=>{
  const d={tipo:'calidad_cafe',datos:{fecha:'2026-10-31',pct_verde:40,pct_brocado:30,pct_pasilla:30,pct_otros:10}};
  expect(draftError(d)).toBe('La suma de verde, brocado, pasilla y otros no puede superar 100 %.');
  expect(mensajeAmable(new Error(JSON.stringify([{code:'custom',path:[],message:draftError(d)}])))).toBe(draftError(d));
 });
 it('report ledger totals preserve income, expenses and balance without double-counting linked movements',()=>{
  expect(reportTotals([{id:'a',tipo:'movimientos',datos:{tipo:'ingreso',valor:200000}},{id:'b',tipo:'movimientos',datos:{tipo:'egreso',valor:120000}},{tipo:'gastos_finca',datos:{monto:120000,movimiento_id:'b'}}])).toMatchObject({income:200000,expenses:120000,balance:80000});
 });
});
