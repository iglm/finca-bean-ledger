import {describe,it,expect,vi,afterEach} from 'vitest';
import {organizeWithFreeModels} from '@/lib/farm-ai.server';
import {FREE_MODEL,FALLBACK_FREE_MODEL} from '@/lib/farm-import';
const input={text:'Mi finca se llama El Porvenir.',today:'2026-10-31',references:{fincas:[],lotes:[],recolectores:[],insumos:[]}};
const response=(model:string)=>new Response(`data: ${JSON.stringify({model,choices:[{delta:{content:JSON.stringify({registros:[],avisos:[]})}}]})}\n\ndata: [DONE]\n\n`);
afterEach(()=>{vi.unstubAllGlobals();vi.unstubAllEnvs();});
describe('Fixed free-only AI',()=>{
 it('uses Inkling at temperature zero with data collection denied',async()=>{
  vi.stubEnv('LOVABLE_API_KEY','test');vi.stubEnv('UDC_OPENROUTER_API_KEY','test');const mock=vi.fn().mockResolvedValue(response(FREE_MODEL));vi.stubGlobal('fetch',mock);
  expect((await organizeWithFreeModels(input)).model).toBe('thinkingmachines/inkling:free');
  expect(JSON.parse(mock.mock.calls[0]?.[1].body)).toMatchObject({model:'thinkingmachines/inkling:free',temperature:0,stream:true,provider:{data_collection:'deny'}});
 });
 it('uses one explicitly named free fallback and never a roulette or paid model',async()=>{
  vi.stubEnv('LOVABLE_API_KEY','test');vi.stubEnv('UDC_OPENROUTER_API_KEY','test');const mock=vi.fn().mockResolvedValueOnce(new Response('unavailable',{status:503})).mockResolvedValueOnce(response(FALLBACK_FREE_MODEL));vi.stubGlobal('fetch',mock);
  expect((await organizeWithFreeModels(input)).model).toBe('google/gemma-4-31b-it:free');expect(mock.mock.calls.map(c=>JSON.parse(c[1].body).model)).toEqual(['thinkingmachines/inkling:free','google/gemma-4-31b-it:free']);
 });
 it('stops immediately when the served model is not free',async()=>{
  vi.stubEnv('LOVABLE_API_KEY','test');vi.stubEnv('UDC_OPENROUTER_API_KEY','test');const mock=vi.fn().mockResolvedValue(response('thinkingmachines/inkling'));vi.stubGlobal('fetch',mock);
  expect((await organizeWithFreeModels(input)).error).toContain('no devolvió un modelo gratuito');expect(mock).toHaveBeenCalledTimes(1);
 });
});
