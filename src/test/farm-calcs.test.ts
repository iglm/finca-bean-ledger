import { describe, it, expect } from 'vitest';
import { liquidacionSemanal, factorRendimiento, costoPorArroba, comparativoAnual, presupuestoVsReal, cierreCosecha, KG_POR_ARROBA } from '@/lib/farm-calcs';
import type { Recoleccion, Mov, Presupuesto, Beneficio } from '@/lib/farm-records';

const rec = (recolector_id: string, fecha: string, kilos: number, tarifa_kg: number): Recoleccion => ({ id: fecha + recolector_id, recolector_id, lote_id: null, fecha, kilos, tarifa_kg });

describe('liquidacionSemanal', () => {
  it('suma kilos y pago por recolector solo dentro de la semana', () => {
    const registros = [
      rec('a', '2026-10-05', 40, 1000),
      rec('a', '2026-10-07', 60, 1000),
      rec('b', '2026-10-06', 30, 1200),
      rec('a', '2026-10-12', 50, 1000), // semana siguiente, no cuenta
    ];
    const t = liquidacionSemanal(registros, '2026-10-05', '2026-10-11');
    expect(t.get('a')).toEqual({ kilos: 100, total: 100000 });
    expect(t.get('b')).toEqual({ kilos: 30, total: 36000 });
  });
});

describe('factorRendimiento', () => {
  it('calcula kg de cereza por kg de pergamino', () => {
    expect(factorRendimiento(550, 100)).toBeCloseTo(5.5);
  });
  it('devuelve null sin producción', () => {
    expect(factorRendimiento(0, 100)).toBeNull();
    expect(factorRendimiento(100, 0)).toBeNull();
  });
});

describe('costoPorArroba', () => {
  it('divide los egresos entre las arrobas de 12.5 kg producidas', () => {
    expect(KG_POR_ARROBA).toBe(12.5);
    expect(costoPorArroba(1000000, 125)).toBeCloseTo(100000);
  });
  it('devuelve null sin kilos producidos', () => {
    expect(costoPorArroba(1000000, 0)).toBeNull();
  });
});

describe('comparativoAnual', () => {
  it('agrupa ingresos y egresos por año ordenados', () => {
    const movs: Mov[] = [
      { id: '1', fecha: '2025-03-01', tipo: 'ingreso', categoria: 'Venta de café', descripcion: '', valor: 500 },
      { id: '2', fecha: '2026-01-15', tipo: 'egreso', categoria: 'Mano de obra', descripcion: '', valor: 200 },
      { id: '3', fecha: '2026-02-01', tipo: 'ingreso', categoria: 'Venta de café', descripcion: '', valor: 800 },
    ];
    expect(comparativoAnual(movs)).toEqual([
      ['2025', { ingresos: 500, egresos: 0 }],
      ['2026', { ingresos: 800, egresos: 200 }],
    ]);
  });
});

describe('presupuestoVsReal', () => {
  it('compara lo presupuestado con el gasto real del mes y categoría', () => {
    const presupuestos: Presupuesto[] = [{ id: 'p1', categoria: 'Mano de obra', mes: '2026-10', valor: 1000 }];
    const movs: Mov[] = [
      { id: '1', fecha: '2026-10-03', tipo: 'egreso', categoria: 'Mano de obra', descripcion: '', valor: 400 },
      { id: '2', fecha: '2026-10-20', tipo: 'egreso', categoria: 'Mano de obra', descripcion: '', valor: 300 },
      { id: '3', fecha: '2026-10-20', tipo: 'egreso', categoria: 'Transporte', descripcion: '', valor: 900 },
      { id: '4', fecha: '2026-09-20', tipo: 'egreso', categoria: 'Mano de obra', descripcion: '', valor: 500 },
    ];
    expect(presupuestoVsReal(presupuestos, movs, '2026-10')).toEqual([{ categoria: 'Mano de obra', presupuestado: 1000, real: 700, diferencia: 300 }]);
  });
});

describe('cierreCosecha', () => {
  it('consolida kilos, ingresos, egresos y balance en el rango de la cosecha', () => {
    const recoleccion = [rec('a', '2026-04-10', 100, 1000), rec('a', '2026-08-01', 50, 1000)];
    const beneficio: Beneficio[] = [{ id: 'b1', lote_id: null, fecha_inicio: '2026-04-15', fecha_fin: null, proceso: 'Beneficio', kg_entrada: 500, kg_salida: 100, notas: '' }];
    const movs: Mov[] = [
      { id: '1', fecha: '2026-05-01', tipo: 'ingreso', categoria: 'Venta de café', descripcion: '', valor: 2000 },
      { id: '2', fecha: '2026-04-20', tipo: 'egreso', categoria: 'Mano de obra', descripcion: '', valor: 500 },
    ];
    expect(cierreCosecha(recoleccion, beneficio, movs, '2026-04-01', '2026-06-30')).toEqual({ kgCereza: 100, kgPergamino: 100, ingresos: 2000, egresos: 500, balance: 1500 });
  });
});
