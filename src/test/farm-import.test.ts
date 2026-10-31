import {describe,it,expect} from 'vitest';
import {isFreeModel,FREE_MODEL,prepareDrafts,validatedImport} from '@/lib/farm-import';
import {emptyGuestFarm} from '@/lib/guest-farm';
describe('Assisted farm input',()=>{
  it('uses only FREE models without paid fallback',()=>{expect(isFreeModel(FREE_MODEL)).toBe(true);expect(isFreeModel('thinkingmachines/inkling:free')).toBe(true);expect(isFreeModel('thinkingmachines/inkling')).toBe(false);});
  it('resolves new lots to their new finca before writing',()=>{const rows=prepareDrafts([{tipo:'fincas',datos:{nombre:'El Porvenir',ubicacion:''}},{tipo:'lotes',datos:{finca_id:'El Porvenir',nombre:'Alto',variedad:'Castillo',densidad_arboles:8000,edad_anios:3,area_ha:2}}],emptyGuestFarm());expect(rows[1]?.datos['finca_id']).toBe(rows[0]?.id);expect(validatedImport(rows,emptyGuestFarm())[1]?.values).toHaveProperty('area_ha',2);});
  it('rejects lots without a finca',()=>{expect(()=>validatedImport([{tipo:'lotes',datos:{finca_id:null,nombre:'Alto',variedad:'Castillo',densidad_arboles:8000,edad_anios:3,area_ha:2}}],emptyGuestFarm())).toThrow('Cada lote debe pertenecer a una finca');});
  it('does not accept unrelated finca references',()=>{expect(()=>validatedImport([{tipo:'lotes',datos:{finca_id:'11111111-1111-4111-8111-111111111111',nombre:'Alto',variedad:'Castillo',densidad_arboles:8000,edad_anios:3,area_ha:2}}],emptyGuestFarm())).toThrow('No se encontró');});
});