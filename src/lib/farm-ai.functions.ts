import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { z } from 'zod';
import { getRequest } from '@tanstack/react-start/server';

export const organizeFarmText = createServerFn({method:'POST'})
  .middleware([requireSupabaseAuth])
  .inputValidator(input=>z.object({text:z.string().trim().min(1).max(50000),today:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),references:z.object({fincas:z.array(z.object({id:z.string().uuid(),nombre:z.string()})).max(200),lotes:z.array(z.object({id:z.string().uuid(),nombre:z.string(),finca_id:z.string().nullable().optional()})).max(500),recolectores:z.array(z.object({id:z.string().uuid(),nombre:z.string()})).max(500),insumos:z.array(z.object({id:z.string().uuid(),nombre:z.string()})).max(500)})}).parse(input))
  .handler(async ({data})=>{
    const { organizeWithFreeModels } = await import('./farm-ai.server');
    return organizeWithFreeModels(data, getRequest().signal);
  });
