ALTER TABLE public.fincas ADD COLUMN IF NOT EXISTS caficultor text NOT NULL DEFAULT '', ADD COLUMN IF NOT EXISTS municipio text NOT NULL DEFAULT '', ADD COLUMN IF NOT EXISTS altitud numeric NOT NULL DEFAULT 0;
ALTER TABLE public.lotes ADD COLUMN IF NOT EXISTS anio_siembra integer, ADD COLUMN IF NOT EXISTS renovacion text NOT NULL DEFAULT 'zoca', ADD COLUMN IF NOT EXISTS estado text NOT NULL DEFAULT 'producción', ADD COLUMN IF NOT EXISTS factor_cereza_cps numeric;
ALTER TABLE public.calidad_cafe ADD COLUMN IF NOT EXISTS pct_otros numeric NOT NULL DEFAULT 0;
ALTER TABLE public.beneficio_secado ADD COLUMN IF NOT EXISTS humedad_inicial numeric, ADD COLUMN IF NOT EXISTS humedad_final numeric;
CREATE TABLE public.registros_v2 (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL, tipo text NOT NULL, datos jsonb NOT NULL DEFAULT '{}'::jsonb, created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT, INSERT, UPDATE, DELETE ON public.registros_v2 TO authenticated;
GRANT ALL ON public.registros_v2 TO service_role;
ALTER TABLE public.registros_v2 ENABLE ROW LEVEL SECURITY;
CREATE POLICY v2_read ON public.registros_v2 FOR SELECT TO authenticated USING (auth.uid() = user_id OR public.es_miembro(user_id));
CREATE POLICY v2_add ON public.registros_v2 FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id OR public.es_miembro(user_id));
CREATE POLICY v2_update ON public.registros_v2 FOR UPDATE TO authenticated USING (auth.uid() = user_id OR public.es_miembro(user_id)) WITH CHECK (auth.uid() = user_id OR public.es_miembro(user_id));
CREATE POLICY v2_delete ON public.registros_v2 FOR DELETE TO authenticated USING (auth.uid() = user_id);
CREATE INDEX registros_v2_owner_type ON public.registros_v2(user_id,tipo);
CREATE OR REPLACE FUNCTION public.validate_v2_scope() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
DECLARE farm uuid; lot uuid;
BEGIN
 farm := (NEW.datos->>'finca_id')::uuid; lot := (NEW.datos->>'lote_id')::uuid;
 IF farm IS NULL OR NOT EXISTS (SELECT 1 FROM public.fincas WHERE id=farm AND user_id=NEW.user_id) THEN RAISE EXCEPTION 'Finca no válida'; END IF;
 IF lot IS NOT NULL AND NOT EXISTS (SELECT 1 FROM public.lotes WHERE id=lot AND finca_id=farm AND user_id=NEW.user_id) THEN RAISE EXCEPTION 'Lote no válido para esta finca'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER validate_v2_scope BEFORE INSERT OR UPDATE ON public.registros_v2 FOR EACH ROW EXECUTE FUNCTION public.validate_v2_scope();