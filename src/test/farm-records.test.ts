import { describe, expect, it } from 'vitest';
import { movementSchema, activitySchema } from '@/lib/farm-records';
describe('Private farm record input', () => {
  it('does not accept an owner supplied by the caller for movements', () => {
    const row = movementSchema.parse({ fecha: '2026-10-27', tipo: 'ingreso', categoria: 'Venta de café', descripcion: '', valor: 120000, user_id: 'other-user' });
    expect(row).not.toHaveProperty('user_id');
    expect(row.valor).toBe(120000);
  });
  it('does not accept an owner supplied by the caller for activities', () => {
    const row = activitySchema.parse({ fecha: '2026-10-27', actividad: 'Recolección', lote: '', trabajadores: 2, jornales: 2, cantidad: 120, unidad: 'kg', costo: 100000, user_id: 'other-user' });
    expect(row).not.toHaveProperty('user_id');
    expect(row.cantidad).toBe(120);
  });
});