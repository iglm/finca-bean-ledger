import type { FarmData } from './farm-records';
import { BACKUP_SCHEMAS } from './farm-backup';
import { TABLE_KEY } from './offline-queue';
import { IMPORT_SCHEMAS, LABELS, fieldLabel, schemaGuide, type Draft } from './farm-import';
import { saleTotals, actualLaborCost, harvestCost } from './farm-v2-calcs';
import type { Sale, LaborLog, Harvest } from './farm-v2';

function download(blob:Blob,name:string){const url=URL.createObjectURL(blob);const a=Object.assign(document.createElement('a'),{href:url,download:name});document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
// Reports describe stored records; strict validation remains at capture/import/backup boundaries.
export function reportDrafts(data:FarmData):Draft[]{return Object.keys(BACKUP_SCHEMAS).flatMap(tipo=>{const key=TABLE_KEY[tipo];const rows=(key?data[key]??[]:[]) as {id:string;[key:string]:unknown}[];return rows.map(row=>{const {id,...datos}=row;return tipo==='registros_v2'?{tipo:String(datos['tipo']),datos:datos['datos'] as Record<string,unknown>,id}:{tipo,datos,id};});});}
type Property={type?:string;enum?:unknown[];default?:unknown;anyOf?:Property[]};
const propertiesFor=(tipo:string)=>(schemaGuide()[tipo] as {properties?:Record<string,Property>})?.properties??{};
const catalogValues=(p:Property):unknown[]=>p.enum??p.anyOf?.flatMap(catalogValues)??(p.type==='boolean'?[true,false]:[]);
const dateKey=(key:string)=>key==='fecha'||key.startsWith('fecha_')||key.startsWith('semana_')||key==='carencia';
const dateVisible=(value:string)=>/^\d{4}-\d{2}-\d{2}$/.test(value)?value.split('-').reverse().join('/'):value;
const references=(data:FarmData):Record<string,{id:string;nombre:string}[]>=>({finca_id:data.fincas,lote_id:data.lotes,recolector_id:data.recolectores,insumo_id:data.insumos});
const money=(value:number)=>value.toLocaleString('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0});
export async function createExcelWorkbook(data:FarmData,template=false){
  const {default:ExcelJS}=await import('exceljs');const book=new ExcelJS.Workbook();const refs=references(data);
  const instructions=book.addWorksheet('Instrucciones');instructions.columns=[{width:32},{width:110}];
  instructions.addRows([
    ['Finca Cafetera','Formatos para completar y volver a subir'],
    ['Cómo llenar','Escribe debajo de la fila EJEMPLO. Esa fila no se importa. No cambies los encabezados.'],
    ['Referencias','En Finca, Lote, Recolector e Insumo escribe el NOMBRE existente, no un código. Puedes crear sus hojas en el mismo archivo.'],
    ['Fechas','dd/mm/aaaa, por ejemplo 31/10/2026. Mes: aaaa-mm, por ejemplo 2026-10.'],
    ['Valores','Números sin $ ni separadores de miles: 120000; decimales con coma o punto: 2,5 o 2.5. Porcentajes de 0 a 100.'],
    ['Listas','Usa las opciones desplegables cuando estén disponibles. Activo, Pagada y Cerrada: Sí o No.'],
    ['Revisión','Al subir el archivo, revisa los borradores. Nada se guarda hasta que confirmes. Los formatos se procesan localmente como invitado.'],
    ['Campos opcionales','Puedes dejar celdas opcionales vacías. Los datos obligatorios faltantes se muestran en la revisión.'],
    ['Hoja','Contenido'],...Object.values(LABELS).map(label=>[label,`Registros de ${label.toLocaleLowerCase('es')}.`]),
  ]);instructions.getRow(1).font={bold:true};instructions.eachRow(row=>{row.alignment={wrapText:true,vertical:'top'};row.height=32;});
  const rows=template?[]:reportDrafts(data);
  for(const tipo of Object.keys(IMPORT_SCHEMAS)){
    const sheet=book.addWorksheet((LABELS[tipo]??tipo).slice(0,31));const properties=propertiesFor(tipo),fields=Object.keys(properties);
    sheet.columns=[{header:'Registro',key:'registro',width:25},...fields.map(key=>({header:fieldLabel(key),key,width:25}))];
    const example:Record<string,unknown>={registro:'EJEMPLO'};
    for(const [key,p] of Object.entries(properties)){
      const values=catalogValues(p);example[key]=values.length?values[0]:p.default??(dateKey(key)?'31/10/2026':key==='mes'?'2026-10':refs[key]?.[0]?.nombre??(key.endsWith('_id')?'Nombre existente':p.type==='number'||p.type==='integer'?1:p.type==='array'?'[]':p.type==='boolean'?'Sí':'Ejemplo'));
      if(typeof example[key]==='object')example[key]=JSON.stringify(example[key]);
      if(typeof example[key]==='boolean')example[key]=example[key]?'Sí':'No';
      if(values.length){const options=values.map(v=>typeof v==='boolean'?(v?'Sí':'No'):String(v));const formula=`"${options.join(',')}"`;if(formula.length<=255){for(let row=3;row<=202;row++)sheet.getCell(row,fields.indexOf(key)+2).dataValidation={type:'list',allowBlank:true,formulae:[formula],showErrorMessage:true,errorTitle:'Elige un valor de la lista',error:'Usa una de las opciones disponibles.'};}}
    }
    if(template){const row=sheet.addRow(example);row.font={italic:true};row.eachCell(cell=>{cell.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFE2E8F0'}};});}
    for(const row of rows.filter(r=>r.tipo===tipo))sheet.addRow({registro:tipo,...Object.fromEntries(Object.entries(row.datos).map(([key,v])=>[key,typeof v==='boolean'?(v?'Sí':'No'):typeof v==='object'&&v!==null?JSON.stringify(v):typeof v==='string'?(refs[key]?.find(r=>r.id===v)?.nombre??dateVisible(v)):v]))});
    sheet.views=[{state:'frozen',ySplit:1}];sheet.getRow(1).font={bold:true};sheet.autoFilter={from:{row:1,column:1},to:{row:1,column:fields.length+1}};
  }
  return book;
}
export async function exportExcel(data:FarmData,template=false){const book=await createExcelWorkbook(data,template);const buffer=await book.xlsx.writeBuffer();download(new Blob([new Uint8Array(buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),template?'finca-formatos.xlsx':'finca-informe.xlsx');}
export function reportTotals(rows:Draft[]){
  let income=0,expenses=0;const linked=new Set(rows.flatMap(r=>[r.datos['movimiento_id'],r.datos['origen_id']]).filter((id):id is string=>typeof id==='string'));
  const sections:Record<string,number>={};
  for(const row of rows){let value:number|null=null;
    if(row.tipo==='movimientos'){value=Number(row.datos['valor']);if(!linked.has(row.id??'')){if(row.datos['tipo']==='ingreso')income+=value;else expenses+=value;}}
    if(row.tipo==='gastos_finca'){value=Number(row.datos['monto']);expenses+=value;}
    if(row.tipo==='ventas_tiquetes'){value=saleTotals({kilos:0,base:0,bonificacion:0,deducciones:0,...row.datos} as Sale).neto;income+=value;}
    if(row.tipo==='bitacora_labores'){value=actualLaborCost({jornales:0,jornal_vigente:0,destajo:0,insumos:0,...row.datos} as LaborLog);expenses+=value;}
    if(row.tipo==='pases_cosecha'){value=harvestCost({...row.datos,personas:row.datos['personas']??[]} as Harvest);expenses+=value;}
    if(row.tipo==='actividades'){value=Number(row.datos['costo']);if(!linked.has(row.id??''))expenses+=value;}
    if(row.tipo==='recoleccion_diaria'){value=Number(row.datos['kilos'])*Number(row.datos['tarifa_kg']);if(!linked.has(row.id??''))expenses+=value;}
    if(row.tipo==='liquidaciones')value=Number(row.datos['total_pagar']);
    if(row.tipo==='cuentas_por_pagar'||row.tipo==='presupuestos')value=Number(row.datos['valor']);
    if(value!==null)sections[row.tipo]=(sections[row.tipo]??0)+value;
  }
  return {income,expenses,balance:income-expenses,sections};
}
export async function exportPdf(data:FarmData,template=false,tipo='fincas'){
  const [{jsPDF},{default:autoTable}]=await Promise.all([import('jspdf'),import('jspdf-autotable')]);const doc=new jsPDF();
  const rows=template?[]:reportDrafts(data),refs=references(data);let y=18;
  doc.setFontSize(18);doc.text(template?`Formato: ${LABELS[tipo]??tipo}`:'Finca Cafetera — Informe',14,y);doc.setFontSize(10);y+=8;
  const dates=rows.flatMap(r=>Object.entries(r.datos).filter(([key,v])=>dateKey(key)&&typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)).map(([,v])=>String(v))).sort();
  doc.text(`Finca: ${data.fincas.map(f=>f.nombre).join(', ')||'Sin finca registrada'}`,14,y,{maxWidth:180});y+=12;
  doc.text(`Periodo: ${dates.length?`${dateVisible(dates[0]??'')} a ${dateVisible(dates.at(-1)??'')}`:'Sin registros fechados'}`,14,y);y+=7;
  doc.text(`Generado: ${new Date().toLocaleDateString('es-CO')}`,14,y);y+=8;
  if(template)autoTable(doc,{startY:y,head:[['Dato','Valor']],body:Object.keys(propertiesFor(tipo)).map(key=>[fieldLabel(key),'________________________'])});
  else{
    const totals=reportTotals(rows);
    autoTable(doc,{startY:y,head:[['Ingresos','Egresos / costos reales','Balance']],body:[[money(totals.income),money(totals.expenses),money(totals.balance)]]});
    y=(doc as unknown as {lastAutoTable:{finalY:number}}).lastAutoTable.finalY+12;
    for(const kind of Object.keys(IMPORT_SCHEMAS)){
      const section=rows.filter(r=>r.tipo===kind);if(!section.length)continue;if(y>240){doc.addPage();y=18;}
      doc.setFontSize(13);doc.text(LABELS[kind]??kind,14,y);y+=5;
      autoTable(doc,{startY:y,head:[['Registro','Datos']],body:section.map((row,index)=>[String(index+1),Object.entries(row.datos).map(([key,v])=>`${fieldLabel(key)}: ${typeof v==='string'?(refs[key]?.find(r=>r.id===v)?.nombre??dateVisible(v)):typeof v==='object'?JSON.stringify(v):String(v??'')}`).join('\n')]),styles:{fontSize:8,overflow:'linebreak'},columnStyles:{0:{cellWidth:20}},foot:totals.sections[kind]===undefined?[]:[['Subtotal',money(totals.sections[kind]??0)]]});
      y=(doc as unknown as {lastAutoTable:{finalY:number}}).lastAutoTable.finalY+12;
    }
  }
  download(doc.output('blob'),template?`finca-formato-${tipo}.pdf`:'finca-informe.pdf');
}
export async function readDocument(file:File):Promise<{drafts:Draft[];text:string}>{
  if(file.size>10_000_000)throw new Error('El archivo supera 10 MB.');const ext=file.name.toLowerCase().split('.').pop();
  if(ext==='xlsx'){
    const {default:ExcelJS}=await import('exceljs');const book=new ExcelJS.Workbook();await book.xlsx.load(await file.arrayBuffer());const drafts:Draft[]=[],text:string[]=[];
    book.eachSheet(sheet=>{
      if(sheet.name==='Instrucciones')return;const sheetType=Object.keys(IMPORT_SCHEMAS).find(t=>(LABELS[t]??t).slice(0,31)===sheet.name||t===sheet.name);let headers:string[]=[];
      const fields=sheetType?Object.keys(propertiesFor(sheetType)):[];
      sheet.eachRow((row,index)=>{
        const cells=(row.values as unknown[]).slice(1);const values=cells.map(v=>v instanceof Date?v.toISOString().slice(0,10):typeof v==='object'&&v!==null&&'text' in v?String(v.text):typeof v==='object'&&v!==null&&'result' in v?String(v.result??''):String(v??''));
        if(index===1){headers=values.map(h=>h.trim());return;}if(!values.some(v=>v.trim())||values[0]?.trim().toUpperCase()==='EJEMPLO')return;
        const record=Object.fromEntries(headers.map((h,i)=>[h,values[i]??'']));
        const tipo=record['Registro']||record['registro']||(IMPORT_SCHEMAS[record['tipo']??'']?record['tipo']:sheetType);if(!tipo||!IMPORT_SCHEMAS[tipo])return;
        const allowed=fields.length?fields:Object.keys(propertiesFor(tipo));const datos:Record<string,unknown>={};
        for(const [header,value]of Object.entries(record)){
          const key=allowed.includes(header)?header:allowed.find(k=>fieldLabel(k).toLocaleLowerCase('es')===header.toLocaleLowerCase('es'));
          if(!key||!value.trim()||(header==='tipo'&&value===tipo&&!record['Registro']))continue;
          const raw=value.trim();if(dateKey(key)&&/^\d{2}\/\d{2}\/\d{4}$/.test(raw)){datos[key]=raw.split('/').reverse().join('-');continue;}
          if(/^(sí|si|no)$/i.test(raw)){datos[key]=/^s/i.test(raw);continue;}
          const property=propertiesFor(tipo)[key];if((property?.type==='number'||property?.type==='integer')&&/^-?\d+(?:[.,]\d+)?$/.test(raw)){datos[key]=Number(raw.replace(',','.'));continue;}
          try{datos[key]=JSON.parse(raw);}catch{datos[key]=raw;}
        }
        if(Object.keys(datos).length){drafts.push({tipo,datos});text.push(JSON.stringify({tipo,datos}));}
      });
    });if(drafts.length>200)throw new Error('Máximo 200 registros por importación.');return {drafts,text:text.join('\n')};
  }
  if(ext==='pdf'){
    const pdfjs=await import('pdfjs-dist');const worker=await import('pdfjs-dist/build/pdf.worker.min.mjs?url');pdfjs.GlobalWorkerOptions.workerSrc=worker.default;
    const task=pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer())});const pdf=await task.promise;
    try{if(pdf.numPages>50)throw new Error('Máximo 50 páginas por PDF.');const text=[];for(let i=1;i<=pdf.numPages;i++){const page=await pdf.getPage(i);const content=await page.getTextContent();text.push(content.items.map(item=>'str' in item?item.str:'').join(' '));}const result=text.join('\n').trim();if(!result)throw new Error('El PDF no contiene texto legible. Usa un PDF con texto o el formato Excel.');return {drafts:[],text:result};}finally{await task.destroy();}
  }
  if(ext==='csv'||ext==='txt')return {drafts:[],text:await file.text()};throw new Error('Selecciona un archivo Excel (.xlsx), PDF, CSV o TXT.');
}
