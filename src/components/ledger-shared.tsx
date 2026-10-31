import { useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Button } from '@/components/ui/button';
import { farmQueryOptions } from '@/lib/farm-query';
import { addRecord, updateRecord, deleteRecord, type TableName } from '@/lib/farm.functions';
import { Pencil, Copy, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState, useRef, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { currentUserId, isNetworkError, isOfflineId, pushOp, readQueue, writeQueue, type QueuedOp } from '@/lib/offline-queue';
import { useGuestAccess } from './farm-access';
import { guestFarmQueryOptions, mutateGuestFarm } from '@/lib/guest-farm';

async function enqueue(op: QueuedOp) {
  const uid = await currentUserId();
  if (!uid) throw new Error('Inicia sesión para guardar.');
  writeQueue(uid, pushOp(readQueue(uid), op));
  return { id: op.id };
}

export const cop = (n: number) => n.toLocaleString('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
export const hoy = () => new Date().toISOString().slice(0, 10);
export const fechaVisible = (v:string)=>/^\d{4}-\d{2}-\d{2}$/.test(v)?v.split('-').reverse().join('/'):v;
export const input = 'w-full rounded-md border border-input bg-card px-3 py-2 text-sm';
export const btn = 'rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90';

export function L({ t, children }: { t: string; children: ReactNode }) {
  return <label className="space-y-1 text-xs text-muted-foreground"><span>{t}</span>{isValidElement(children)?cloneElement(children as ReactElement<Record<string,unknown>>, {'aria-label':t}):children}</label>;
}

export function Card({ t, v, tone }: { t: string; v: string; tone?: string | undefined }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <p className="text-xs text-muted-foreground">{t}</p>
      <p className={`mt-1 text-2xl font-bold ${tone ?? ''}`}>{v}</p>
    </div>
  );
}

export function Section({ title, children, actions }: { title: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="rounded-lg border bg-card p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-serif text-xl font-bold">{title}</h2>
        {actions}
      </div>
      {children}
    </section>
  );
}

export function useRecordActions() {
  const guest = useGuestAccess();
  const queryClient = useQueryClient();
  const add = useServerFn(addRecord);
  const update = useServerFn(updateRecord);
  const remove = useServerFn(deleteRecord);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function run(work: () => Promise<void>) {
    if (busy) return;
    setBusy(true); setError('');
    try { await work(); await queryClient.invalidateQueries({ queryKey: guest ? guestFarmQueryOptions.queryKey : farmQueryOptions.queryKey }); }
    catch (e) { setError(mensajeAmable(e)); }
    finally { setBusy(false); }
  }
  return {
    run, busy, error,
    add: async (table: TableName, values: unknown): Promise<{ id: string }> => {
      if (guest) return mutateGuestFarm({ op: 'add', table, id: crypto.randomUUID(), values });
      const op: QueuedOp = { op: 'add', table, id: crypto.randomUUID(), values };
      if (!navigator.onLine) return enqueue(op);
      try { return await add({ data: { table, values, id:op.id } }); } catch (e) { if (isNetworkError(e)) return enqueue(op); throw e; }
    },
    update: async (table: TableName, id: string, values: unknown) => {
      if (guest) { mutateGuestFarm({ op: 'update', table, id, values }); return; }
      const op: QueuedOp = { op: 'update', table, id, values };
      const uid=await currentUserId();
      if (!navigator.onLine || isOfflineId(id) || (uid&&readQueue(uid).some(o=>o.id===id&&o.op==='add'))) { await enqueue(op); return; }
      try { await update({ data: { table, id, values } }); } catch (e) { if (isNetworkError(e)) { await enqueue(op); return; } throw e; }
    },
    remove: async (table: TableName, id: string) => {
      if (!confirm('¿Eliminar este registro?')) return;
      await run(async () => {
        if (guest) { mutateGuestFarm({ op: 'delete', table, id }); return; }
        const op: QueuedOp = { op: 'delete', table, id };
        const uid=await currentUserId();
        if (!navigator.onLine || isOfflineId(id) || (uid&&readQueue(uid).some(o=>o.id===id&&o.op==='add'))) { await enqueue(op); return; }
        try { await remove({ data: { table, id } }); } catch (e) { if (isNetworkError(e)) { await enqueue(op); return; } throw e; }
      });
    },
  };
}

export function RowActions({ onEdit, onDuplicate, onDelete, disabled }: { onEdit?: () => void; onDuplicate?: () => void; onDelete: () => void; disabled?: boolean }) {
  return (
    <div className="flex justify-end gap-1">
      {onEdit && <Button type="button" variant="ghost" size="icon" aria-label="Editar" title="Editar" disabled={disabled} onClick={onEdit}><Pencil /></Button>}
      {onDuplicate && <Button type="button" variant="ghost" size="icon" aria-label="Duplicar" title="Duplicar" disabled={disabled} onClick={onDuplicate}><Copy /></Button>}
      <Button type="button" variant="ghost" size="icon" className="text-destructive" aria-label="Eliminar" title="Eliminar" disabled={disabled} onClick={onDelete}><Trash2 /></Button>
    </div>
  );
}

export function descargarCsv(nombre: string, encabezados: string[], filas: (string | number)[][]) {
  const esc = (v: string | number) => `"${String(v).replaceAll('"', '""')}"`;
  const csv = [encabezados, ...filas].map((f) => f.map(esc).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: nombre });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function loteNombre(lotes: { id: string; nombre: string }[], id?: string | null) {
  return lotes.find((l) => l.id === id)?.nombre ?? '';
}

/** Envía los cambios guardados sin internet cuando vuelve la conexión. */
export function useOfflineSync() {
  const guest = useGuestAccess();
  const queryClient = useQueryClient();
  const add = useServerFn(addRecord);
  const update = useServerFn(updateRecord);
  const remove = useServerFn(deleteRecord);
  const syncLock=useRef(false);
  const [pendientes, setPendientes] = useState(0);
  const [online, setOnline] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => { if (guest) return; const uid = await currentUserId(); setPendientes(uid ? readQueue(uid).length : 0); }, [guest]);

  const sync = useCallback(async () => {
    if (guest) return;
    const uid = await currentUserId();
    if (!uid || !navigator.onLine || syncLock.current) return;
    let q = readQueue(uid);
    if (!q.length) return;
    syncLock.current=true; setSyncing(true); setError('');
    const ids = new Map<string, string>();
    try {
      while (q.length) {
        const op = q[0];
        if (!op) break;
        const table = op.table as TableName;
        const realId = ids.get(op.id) ?? op.id;
        try {
          if (op.op === 'add') { const r = await add({ data: { table, values: op.values, ...(isOfflineId(op.id)?{}:{id:op.id}) } }); ids.set(op.id, r.id); }
          else if (op.op === 'update') await update({ data: { table, id: realId, values: op.values } });
          else await remove({ data: { table, id: realId } });
        } catch (e) {
          if (isNetworkError(e)) throw e;
          setError('Un cambio pendiente no se pudo guardar. Se conserva en este dispositivo para reintentarlo.');
          break;
        }
        const latest=readQueue(uid);const acknowledged=latest.findIndex(x=>JSON.stringify(x)===JSON.stringify(op));if(acknowledged>=0)latest.splice(acknowledged,1);writeQueue(uid,latest);q=latest;
      }
    } catch { /* sin conexión: se reintenta luego */ }
    finally {
      syncLock.current=false; setSyncing(false); await refresh();
      await queryClient.invalidateQueries({ queryKey: farmQueryOptions.queryKey });
    }
  }, [add, update, remove, queryClient, refresh, guest]);

  useEffect(() => {
    setOnline(navigator.onLine); void refresh(); void sync();
    const on = () => { setOnline(true); void sync(); };
    const off = () => setOnline(false);
    const q = () => void refresh();
    window.addEventListener('online', on); window.addEventListener('offline', off); window.addEventListener('finca-cola', q);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); window.removeEventListener('finca-cola', q); };
  }, [refresh, sync]);

  return { pendientes, online, syncing, error, sync };
}

/** Convierte errores de validación (a veces llegan como JSON) en un mensaje en español. */
export function mensajeAmable(e: unknown): string {
  const raw = e instanceof Error ? e.message : '';
  if (!raw) return 'No se pudo guardar el cambio. Inténtalo de nuevo.';
  try {
    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.issues) ? parsed.issues : null;
    if (list) {
      const msgs = list.map((i: { message?: string }) => i?.message).filter((m: unknown): m is string => typeof m === 'string' && /[áéíóúñ]|[a-z] [a-z]/i.test(m));
      return msgs.length ? Array.from(new Set(msgs)).join(' ') : 'Revisa los valores del formulario: hay datos fuera de rango.';
    }
  } catch { /* no es JSON */ }
  return raw;
}
