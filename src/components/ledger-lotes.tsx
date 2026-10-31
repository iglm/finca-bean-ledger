import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { hoy, input, btn, L, Section, useRecordActions, RowActions, loteNombre, fechaVisible } from './ledger-shared';
import type { FarmData } from '@/lib/farm-records';

const VARIEDADES = ['Castillo', 'Caturra', 'Colombia', 'Típica', 'Borbón', 'Tabi', 'Geisha', 'Otra'];
const TIPOS_HIST = ['Fertilización', 'Poda', 'Manejo de plagas', 'Renovación / zoca', 'Siembra', 'Análisis de suelo', 'Otro'];

export function Lotes({ data }: { data: FarmData }) {
  const { fincas, lotes, historial } = data;
  const action = useRecordActions();
  const [finca, setFinca] = useState({ nombre: '', ubicacion: '' });
  const vacioLote = { finca_id: '', nombre: '', variedad: 'Castillo', densidad_arboles: '', edad_anios: '', area_ha: '' };
  const [lote, setLote] = useState(vacioLote);
  const [loteSel, setLoteSel] = useState('');
  const [hist, setHist] = useState({ fecha: hoy(), tipo: 'Fertilización', descripcion: '' });
  const [editFinca,setEditFinca]=useState<string|null>(null);
  const [editLote,setEditLote]=useState<string|null>(null);

  const guardarFinca = async (e: FormEvent) => {
    e.preventDefault();
    if (!finca.nombre) return;
    await action.run(async () => { if(editFinca)await action.update('fincas',editFinca,finca);else await action.add('fincas', finca); setEditFinca(null); setFinca({ nombre: '', ubicacion: '' }); });
  };
  const guardarLote = async (e: FormEvent) => {
    e.preventDefault();
    if (!lote.nombre || !fincas.length) return;
    await action.run(async () => {
      const values={ finca_id: lote.finca_id || fincas[0]?.id || null, nombre: lote.nombre, variedad: lote.variedad, densidad_arboles: Number(lote.densidad_arboles) || 0, edad_anios: Number(lote.edad_anios) || 0, area_ha: Number(lote.area_ha) || 0 };
      if(editLote)await action.update('lotes',editLote,values);else await action.add('lotes',values);
      setEditLote(null);
      setLote(vacioLote);
    });
  };
  const guardarHist = async (e: FormEvent) => {
    e.preventDefault();
    if (!loteSel) return;
    await action.run(async () => {
      await action.add('historial_agronomico', { lote_id: loteSel, fecha: hist.fecha, tipo: hist.tipo, descripcion: hist.descripcion });
      setHist({ ...hist, descripcion: '' });
    });
  };

  return (
    <div className="space-y-6">
      {action.error && <p role="alert" className="text-sm text-destructive">{action.error}</p>}
      <Section title={editFinca ? 'Editar finca' : '1. Crear finca'}>
        <form onSubmit={guardarFinca} className="mb-3 flex flex-wrap items-end gap-2">
          <L t="Nombre de la finca"><input id="crear-finca" required className={input} value={finca.nombre} onChange={(e) => setFinca({ ...finca, nombre: e.target.value })} /></L>
          <L t="Ubicación"><input className={input} value={finca.ubicacion} onChange={(e) => setFinca({ ...finca, ubicacion: e.target.value })} placeholder="Vereda, municipio" /></L>
          <Button type="submit" disabled={action.busy} className={btn}>{editFinca?'Guardar finca':'Agregar finca'}</Button>
        </form>
        {fincas.length === 0 ? <p className="text-sm text-muted-foreground">Registra tu primera finca.</p> : (
          <ul className="divide-y text-sm">{fincas.map((f) => (
            <li key={f.id} className="flex items-center justify-between py-2">
              <span><strong>{f.nombre}</strong>{f.ubicacion ? ` — ${f.ubicacion}` : ''}</span>
              <RowActions disabled={action.busy} onEdit={()=>{setEditFinca(f.id);setFinca({nombre:f.nombre,ubicacion:f.ubicacion});}} onDelete={() => action.remove('fincas', f.id)} />
            </li>))}</ul>)}
      </Section>

      <Section title={editLote ? 'Editar lote' : '2. Crear lotes o cuadros'}>
        <form onSubmit={guardarLote} className="mb-3 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <L t="Finca del lote"><select required={fincas.length > 0} className={input} value={lote.finca_id || fincas[0]?.id || ''} onChange={(e) => setLote({ ...lote, finca_id: e.target.value })}>{fincas.length === 0 && <option value="">Sin finca</option>}{fincas.map((f) => <option key={f.id} value={f.id}>{f.nombre}</option>)}</select></L>
          <L t="Nombre del lote"><input id="crear-lote" required className={input} value={lote.nombre} onChange={(e) => setLote({ ...lote, nombre: e.target.value })} placeholder="Ej: Lote alto" /></L>
          <L t="Variedad de café"><select className={input} value={lote.variedad} onChange={(e) => setLote({ ...lote, variedad: e.target.value })}>{VARIEDADES.map((v) => <option key={v}>{v}</option>)}</select></L>
          <L t="Densidad (árboles/ha)"><input type="number" min="0" className={input} value={lote.densidad_arboles} onChange={(e) => setLote({ ...lote, densidad_arboles: e.target.value })} /></L>
          <L t="Edad del cafetal (años)"><input type="number" min="0" step="0.5" className={input} value={lote.edad_anios} onChange={(e) => setLote({ ...lote, edad_anios: e.target.value })} /></L>
          <L t="Área (hectáreas)"><input type="number" min="0" step="0.01" className={input} value={lote.area_ha} onChange={(e) => setLote({ ...lote, area_ha: e.target.value })} /></L>
          <div className="sm:col-span-3 lg:col-span-6"><Button type="submit" disabled={action.busy || !fincas.length} className={btn}>{editLote?'Guardar lote':'Agregar lote'}</Button>{!fincas.length && <p className="mt-2 text-sm text-muted-foreground">Primero registra una finca.</p>}</div>
        </form>
        {lotes.length === 0 ? <p className="text-sm text-muted-foreground">Sin lotes todavía.</p> : (
          <div className="overflow-x-auto"><table className="w-full text-sm">
            <thead className="text-left text-muted-foreground"><tr><th>Lote</th><th>Finca</th><th>Variedad</th><th>Densidad</th><th>Edad</th><th>Área</th><th /></tr></thead>
            <tbody>{lotes.map((l) => (
              <tr key={l.id} className="border-t">
                <td className="py-2 font-semibold">{l.nombre}</td>
                <td>{fincas.find((f) => f.id === l.finca_id)?.nombre ?? '—'}</td>
                <td>{l.variedad}</td><td>{l.densidad_arboles ? `${l.densidad_arboles} árb/ha` : '—'}</td>
                <td>{l.edad_anios ? `${l.edad_anios} años` : '—'}</td><td>{l.area_ha ? `${l.area_ha} ha` : '—'}</td>
                <td><RowActions disabled={action.busy} onEdit={()=>{setEditLote(l.id);setLote({finca_id:l.finca_id??'',nombre:l.nombre,variedad:l.variedad,densidad_arboles:String(l.densidad_arboles),edad_anios:String(l.edad_anios),area_ha:String(l.area_ha)});}} onDelete={() => action.remove('lotes', l.id)} /></td>
              </tr>))}</tbody>
          </table></div>)}
      </Section>

      <Section title="Historial agronómico por lote">
        <form onSubmit={guardarHist} className="mb-3 flex flex-wrap items-end gap-2">
          <L t="Lote"><select className={input} value={loteSel} onChange={(e) => setLoteSel(e.target.value)}><option value="">Elige un lote</option>{lotes.map((l) => <option key={l.id} value={l.id}>{l.nombre}</option>)}</select></L>
          <L t="Fecha"><input type="date" className={input} value={hist.fecha} onChange={(e) => setHist({ ...hist, fecha: e.target.value })} /></L>
          <L t="Tipo"><select className={input} value={hist.tipo} onChange={(e) => setHist({ ...hist, tipo: e.target.value })}>{TIPOS_HIST.map((t) => <option key={t}>{t}</option>)}</select></L>
          <L t="Descripción"><input className={input} value={hist.descripcion} onChange={(e) => setHist({ ...hist, descripcion: e.target.value })} placeholder="Ej: aplicación de 18-18-18" /></L>
          <Button type="submit" disabled={action.busy || !loteSel} className={btn}>Registrar</Button>
        </form>
        {historial.length === 0 ? <p className="text-sm text-muted-foreground">Sin historial todavía.</p> : (
          <ul className="divide-y text-sm">{[...historial].sort((a, b) => b.fecha.localeCompare(a.fecha)).map((h) => (
            <li key={h.id} className="flex items-center justify-between py-2">
              <span><span className="text-muted-foreground">{fechaVisible(h.fecha)}</span> — <strong>{h.tipo}</strong> en {loteNombre(lotes, h.lote_id)}: {h.descripcion}</span>
              <RowActions disabled={action.busy} onDelete={() => action.remove('historial_agronomico', h.id)} />
            </li>))}</ul>)}
      </Section>
    </div>
  );
}
