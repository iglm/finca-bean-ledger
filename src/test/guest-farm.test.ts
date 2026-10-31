import { beforeEach, describe, expect, it } from 'vitest';
import { guestFarmQueryOptions, mutateGuestFarm, readGuestFarm, saveGuestConfig } from '@/lib/guest-farm';
import { readCache, readQueue, saveCache, writeQueue } from '@/lib/offline-queue';

const movement = { fecha: '2026-10-28', tipo: 'ingreso', categoria: 'Venta de café', descripcion: 'Café invitado', valor: 150000, lote_id: null };

describe('registros de invitado sin cuenta', () => {
  beforeEach(() => localStorage.clear());
  it('guarda, vuelve a leer, edita y elimina ingresos sin sesión', () => {
    const id = crypto.randomUUID();
    mutateGuestFarm({ op: 'add', table: 'movimientos', id, values: movement });
    expect(readGuestFarm().movs[0]?.valor).toBe(150000);
    mutateGuestFarm({ op: 'update', table: 'movimientos', id, values: { ...movement, valor: 200000 } });
    expect(readGuestFarm().movs[0]?.valor).toBe(200000);
    mutateGuestFarm({ op: 'delete', table: 'movimientos', id });
    expect(readGuestFarm().movs).toEqual([]);
  });
  it('mantiene los datos de invitado separados de cuentas y de su cola de sincronización', () => {
    const account = readGuestFarm();
    account.movs = [{ ...movement, tipo: 'ingreso', id: crypto.randomUUID(), valor: 990000 }];
    saveCache('account-user', account);
    writeQueue('account-user', [{ op: 'delete', table: 'movimientos', id: account.movs[0]?.id ?? '' }]);
    expect(readGuestFarm().movs).toEqual([]);
    mutateGuestFarm({ op: 'add', table: 'movimientos', id: crypto.randomUUID(), values: movement });
    expect(readCache('account-user')?.movs[0]?.valor).toBe(990000);
    expect(readQueue('account-user')).toHaveLength(1);
    expect(guestFarmQueryOptions.queryKey).toEqual(['guest-farm-records']);
  });
  it('conserva la configuración local sin acceso compartido', () => {
    saveGuestConfig({ tarifa_jornal: 65000, precio_arroba: 180000 });
    expect(readGuestFarm().config).toEqual({ tarifa_jornal: 65000, precio_arroba: 180000 });
    expect(readGuestFarm().rol).toBe('invitado');
    expect(readGuestFarm().miembros).toEqual([]);
  });
  it('valida registros y permite relacionar lotes locales con fincas locales', () => {
    const id = crypto.randomUUID();
    mutateGuestFarm({ op: 'add', table: 'fincas', id, values: { nombre: 'Finca invitada', ubicacion: '' } });
    mutateGuestFarm({ op: 'add', table: 'lotes', id: crypto.randomUUID(), values: { finca_id: id, nombre: 'Lote 1', variedad: 'Castillo', densidad_arboles: 5000, edad_anios: 3, area_ha: 1 } });
    expect(readGuestFarm().lotes[0]?.finca_id).toBe(id);
    expect(() => mutateGuestFarm({ op: 'add', table: 'movimientos', id: crypto.randomUUID(), values: { ...movement, valor: -1 } })).toThrow();
    expect(readGuestFarm().movs).toHaveLength(0);
  });
});