import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { cop, hoy, input, btn, L, Section, useRecordActions, RowActions, loteNombre, fechaVisible } from './ledger-shared';
import { factorRendimiento, cierreCosecha } from '@/lib/farm-calcs';
import type { FarmData } from '@/lib/farm-records';

export function Calidad({ data }: { data: FarmData }) {
  const { calidad, beneficio, lotes, cosechas, recoleccion, movs } = data;
  const action = useRecordActions();
  const [c, setC] = useState({ lote_id: '', fecha: hoy(), pct_verde: '', pct_brocado: '', pct_pasilla: '',pct_otros:'' });
  const [b, setB] = useState({ lote_id: '', fecha_inicio: hoy(), fecha_fin: '', proceso: 'Beneficio', kg_entrada: '', kg_salida: '', notas: '',humedad_inicial:'',humedad_final:'' });
  const [editB,setEditB]=useState<string|null>(null);
  const [editC,setEditC]=useState<string|null>(null);
  const [errC,setErrC]=useState('');
  const [cos, setCos] = useState({ nombre: '', fecha_inicio: hoy(), fecha_fin: '' });
  const [cosSel, setCosSel] = useState('');

  const guardarCalidad = async (e: FormEvent) => {
    e.preventDefault();
    const pcts=[c.pct_verde,c.pct_brocado,c.pct_pasilla,c.pct_otros].map(v=>Number(v)||0);
    if(pcts.some(v=>v<0||v>100)){setErrC('Cada porcentaje debe estar entre 0 y 100 %.');return;}
    const suma=pcts.reduce((a,b)=>a+b,0);
    if(suma>100){setErrC(`La suma de los porcentajes no puede pasar de 100 %. Llevas ${suma.toLocaleString('es-CO')} %: ajusta los valores.`);return;}
    setErrC('');
    await action.run(async () => {
      const values={ lote_id: c.lote_id || null, fecha: c.fecha, pct_verde: Number(c.pct_verde) || 0, pct_brocado: Number(c.pct_brocado) || 0, pct_pasilla: Number(c.pct_pasilla) || 0,pct_otros:Number(c.pct_otros)||0 };
      if(editC)await action.update('calidad_cafe',editC,values);else await action.add('calidad_cafe',values);setEditC(null);
      setC({ ...c, pct_verde: '', pct_brocado: '', pct_pasilla: '' });
    });
  };
  const guardarBeneficio = async (e: FormEvent) => {
    e.preventDefault();
    await action.run(async () => {
      const values={ lote_id: b.lote_id || null, fecha_inicio: b.fecha_inicio, fecha_fin: b.fecha_fin || null, proceso: b.proceso, kg_entrada: Number(b.kg_entrada) || 0, kg_salida: Number(b.kg_salida) || 0, notas: b.notas,humedad_inicial:b.humedad_inicial?Number(b.humedad_inicial):null,humedad_final:b.humedad_final?Number(b.humedad_final):null };
      if(editB)await action.update('beneficio_secado',editB,values);else await action.add('beneficio_secado',values);setEditB(null);
      setB({ ...b, kg_entrada: '', kg_salida: '', notas: '' });
    });
  };
  const guardarCosecha = async (e: FormEvent) => {
    e.preventDefault();
    if (!cos.nombre) return;
    await action.run(async () => {
      await action.add('cosechas', { nombre: cos.nombre, fecha_inicio: cos.fecha_inicio, fecha_fin: cos.fecha_fin || null, cerrada: false, notas: '' });
      setCos({ nombre: '', fecha_inicio: hoy(), fecha_fin: '' });
    });
  };

  const cosecha = cosechas.find((x) => x.id === cosSel);
  const cierre = cosecha ? cierreCosecha(recoleccion, beneficio, movs, cosecha.fecha_inicio, cosecha.fecha_fin ?? hoy()) : null;
  const factorGlobal = factorRendimiento(beneficio.reduce((s, x) => s + x.kg_entrada, 0), beneficio.reduce((s, x) => s + x.kg_salida, 0));

  return (
    <div className="space-y-6">
      {action.error && <p role="alert" className="text-sm text-destructive">{action.error}</p>}
      <Section title="Control de calidad del café">
        {errC && <p role="alert" className="mb-3 text-sm text-destructive">{errC}</p>}
        <form noValidate onSubmit={guardarCalidad} className="mb-3 grid gap-3 sm:grid-cols-5">
          <L t="Fecha"><input type="date" className={input} value={c.fecha} onChange={(e) => setC({ ...c, fecha: e.target.value })} /></L>
          <L t="Lote"><select className={input} value={c.lote_id} onChange={(e) => setC({ ...c, lote_id: e.target.value })}><option value="">General</option>{lotes.map((l) => <option key={l.id} value={l.id}>{l.nombre}</option>)}</select></L>
          <L t="% verde"><input type="number" min="0" max="100" step="0.1" className={input} value={c.pct_verde} onChange={(e) => setC({ ...c, pct_verde: e.target.value })} /></L>
          <L t="% brocado"><input type="number" min="0" max="100" step="0.1" className={input} value={c.pct_brocado} onChange={(e) => setC({ ...c, pct_brocado: e.target.value })} /></L>
          <L t="% pasilla"><input type="number" min="0" max="100" step="0.1" className={input} value={c.pct_pasilla} onChange={(e) => setC({ ...c, pct_pasilla: e.target.value })} /></L>
          <L t="% otros"><input type="number" min="0" max="100" step="0.1" className={input} value={c.pct_otros} onChange={e=>setC({...c,pct_otros:e.target.value})}/></L>
          <div className="sm:col-span-5"><Button type="submit" disabled={action.busy} className={btn}>Registrar análisis</Button></div>
        </form>
        {calidad.length === 0 ? <p className="text-sm text-muted-foreground">Sin análisis de calidad todavía.</p> : (
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground"><tr><th>Fecha</th><th>Lote</th><th>% verde</th><th>% brocado</th><th>% pasilla</th><th /></tr></thead>
            <tbody>{[...calidad].sort((a, b2) => b2.fecha.localeCompare(a.fecha)).map((x) => (
              <tr key={x.id} className="border-t"><td className="py-1.5">{fechaVisible(x.fecha)}</td><td>{loteNombre(lotes, x.lote_id) || 'General'}</td>
                <td>{x.pct_verde}%</td><td>{x.pct_brocado}%</td><td>{x.pct_pasilla}%</td>
                <td><RowActions disabled={action.busy} onEdit={()=>{setEditC(x.id);setC({lote_id:x.lote_id??'',fecha:x.fecha,pct_verde:String(x.pct_verde),pct_brocado:String(x.pct_brocado),pct_pasilla:String(x.pct_pasilla),pct_otros:String(x.pct_otros)});}} onDelete={() => action.remove('calidad_cafe', x.id)} /></td></tr>))}</tbody>
          </table>)}
      </Section>

      <Section title={`Beneficio y secado${factorGlobal ? ` — factor de rendimiento: ${factorGlobal.toFixed(2)} kg cereza por kg pergamino` : ''}`}>
        <form onSubmit={guardarBeneficio} className="mb-3 grid gap-3 sm:grid-cols-4">
          <L t="Proceso"><select className={input} value={b.proceso} onChange={(e) => setB({ ...b, proceso: e.target.value })}>{['Beneficio', 'Secado', 'Trilla'].map((p) => <option key={p}>{p}</option>)}</select></L>
          <L t="Lote"><select className={input} value={b.lote_id} onChange={(e) => setB({ ...b, lote_id: e.target.value })}><option value="">General</option>{lotes.map((l) => <option key={l.id} value={l.id}>{l.nombre}</option>)}</select></L>
          <L t="Fecha inicio"><input type="date" className={input} value={b.fecha_inicio} onChange={(e) => setB({ ...b, fecha_inicio: e.target.value })} /></L>
          <L t="Fecha fin"><input type="date" className={input} value={b.fecha_fin} onChange={(e) => setB({ ...b, fecha_fin: e.target.value })} /></L>
          <L t={b.proceso==='Trilla'?'Kg entrada (CPS)':b.proceso==='Secado'?'Kg entrada (pergamino húmedo)':'Kg entrada (cereza)'}><input type="number" min="0" step="0.1" className={input} value={b.kg_entrada} onChange={(e) => setB({ ...b, kg_entrada: e.target.value })} /></L>
          <L t={b.proceso==='Trilla'?'Kg salida (café verde)':b.proceso==='Secado'?'Kg salida (CPS)':'Kg salida (pergamino húmedo)'}><input type="number" min="0" step="0.1" className={input} value={b.kg_salida} onChange={(e) => setB({ ...b, kg_salida: e.target.value })} /></L>
          {b.proceso==='Secado'&&<><L t="Humedad inicial (%)"><input type="number" min="0" max="100" required className={input} value={b.humedad_inicial} onChange={e=>setB({...b,humedad_inicial:e.target.value})}/></L><L t="Humedad final (%)"><input type="number" min="0" max="100" required className={input} value={b.humedad_final} onChange={e=>setB({...b,humedad_final:e.target.value})}/></L></>}
          <L t="Notas"><input className={input} value={b.notas} onChange={(e) => setB({ ...b, notas: e.target.value })} /></L>
          <div className="flex items-end"><Button type="submit" disabled={action.busy} className={btn}>Registrar</Button></div>
        </form>
        {beneficio.length === 0 ? <p className="text-sm text-muted-foreground">Sin registros de beneficio todavía.</p> : (
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground"><tr><th>Proceso</th><th>Lote</th><th>Inicio</th><th>Fin</th><th className="text-right">Entrada</th><th className="text-right">Salida</th><th className="text-right">Factor</th><th /></tr></thead>
            <tbody>{[...beneficio].sort((a, b2) => b2.fecha_inicio.localeCompare(a.fecha_inicio)).map((x) => {
              const fr = factorRendimiento(x.kg_entrada, x.kg_salida);
              return (
                <tr key={x.id} className="border-t"><td className="py-1.5">{x.proceso}</td><td>{loteNombre(lotes, x.lote_id) || 'General'}</td>
                  <td>{fechaVisible(x.fecha_inicio)}</td><td>{x.fecha_fin ? fechaVisible(x.fecha_fin) : '—'}</td>
                  <td className="text-right">{x.kg_entrada} kg</td><td className="text-right">{x.kg_salida} kg</td>
                  <td className="text-right font-semibold">{fr ? fr.toFixed(2) : '—'}</td>
                  <td><RowActions disabled={action.busy} onEdit={()=>{setEditB(x.id);setB({lote_id:x.lote_id??'',fecha_inicio:x.fecha_inicio,fecha_fin:x.fecha_fin??'',proceso:x.proceso,kg_entrada:String(x.kg_entrada),kg_salida:String(x.kg_salida),notas:x.notas,humedad_inicial:x.humedad_inicial===null||x.humedad_inicial===undefined?'':String(x.humedad_inicial),humedad_final:x.humedad_final===null||x.humedad_final===undefined?'':String(x.humedad_final)});}} onDelete={() => action.remove('beneficio_secado', x.id)} /></td></tr>);
            })}</tbody>
          </table>)}
      </Section>

      <Section title="Cosechas y cierre consolidado">
        <form onSubmit={guardarCosecha} className="mb-3 flex flex-wrap items-end gap-2">
          <L t="Nombre (ej: Cosecha 2026-1)"><input className={input} value={cos.nombre} onChange={(e) => setCos({ ...cos, nombre: e.target.value })} /></L>
          <L t="Inicio"><input type="date" className={input} value={cos.fecha_inicio} onChange={(e) => setCos({ ...cos, fecha_inicio: e.target.value })} /></L>
          <L t="Fin"><input type="date" className={input} value={cos.fecha_fin} onChange={(e) => setCos({ ...cos, fecha_fin: e.target.value })} /></L>
          <Button type="submit" disabled={action.busy} className={btn}>Crear cosecha</Button>
        </form>
        {cosechas.length > 0 && (
          <div className="mb-3 flex flex-wrap items-end gap-2">
            <L t="Ver cierre de"><select className={input} value={cosSel} onChange={(e) => setCosSel(e.target.value)}><option value="">Elige una cosecha</option>{cosechas.map((x) => <option key={x.id} value={x.id}>{x.nombre}</option>)}</select></L>
            {cosecha && !cosecha.cerrada && <Button variant="outline" disabled={action.busy} onClick={() => action.run(async () => { await action.update('cosechas', cosecha.id, { nombre: cosecha.nombre, fecha_inicio: cosecha.fecha_inicio, fecha_fin: cosecha.fecha_fin ?? hoy(), cerrada: true, notas: cosecha.notas }); })}>Cerrar cosecha</Button>}
          </div>)}
        {cosecha && cierre && (
          <div className="grid gap-3 sm:grid-cols-5">
            <div className="rounded-md border p-3"><p className="text-xs text-muted-foreground">Cereza recolectada</p><p className="text-lg font-bold">{cierre.kgCereza} kg</p></div>
            <div className="rounded-md border p-3"><p className="text-xs text-muted-foreground">Pergamino producido</p><p className="text-lg font-bold">{cierre.kgPergamino} kg</p></div>
            <div className="rounded-md border p-3"><p className="text-xs text-muted-foreground">Ingresos</p><p className="text-lg font-bold text-success">{cop(cierre.ingresos)}</p></div>
            <div className="rounded-md border p-3"><p className="text-xs text-muted-foreground">Egresos</p><p className="text-lg font-bold text-destructive">{cop(cierre.egresos)}</p></div>
            <div className="rounded-md border p-3"><p className="text-xs text-muted-foreground">Balance {cosecha.cerrada ? '(cerrada)' : ''}</p><p className={`text-lg font-bold ${cierre.balance >= 0 ? 'text-success' : 'text-destructive'}`}>{cop(cierre.balance)}</p></div>
          </div>)}
        {cosechas.length === 0 && <p className="text-sm text-muted-foreground">Crea una cosecha para consolidar sus totales al finalizar.</p>}
      </Section>
    </div>
  );
}
