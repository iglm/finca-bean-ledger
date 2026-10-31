import { describe, it, expect } from 'vitest';
import { pushOp, applyQueue } from '@/lib/offline-queue';

describe('cola offline', () => {
  it('borrar un registro creado sin internet lo quita de la cola', () => {
    const q = pushOp([], { op: 'add', table: 'lluvias', id: 'offline-1', values: { mm: 5 } });
    expect(pushOp(q, { op: 'delete', table: 'lluvias', id: 'offline-1' })).toEqual([]);
  });
  it('los cambios pendientes se ven en los datos', () => {
    const q = pushOp([], { op: 'add', table: 'lluvias', id: 'offline-1', values: { mm: 5 } });
    const d = applyQueue({ lluvias: [{ id: 'a', mm: 2 }] } as any, q);
    expect(d.lluvias.map((l: any) => l.id)).toEqual(['offline-1', 'a']);
  });
});
