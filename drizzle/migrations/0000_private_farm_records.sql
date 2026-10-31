CREATE TABLE public.movimientos (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL DEFAULT auth.uid(),
 fecha date NOT NULL,
 tipo text NOT NULL CHECK (tipo IN ('ingreso','egreso')),
 categoria text NOT NULL,
 descripcion text NOT NULL DEFAULT '',
 valor numeric NOT NULL CHECK (valor > 0),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, DELETE ON public.movimientos TO authenticated;
GRANT ALL ON public.movimientos TO service_role;
ALTER TABLE public.movimientos ENABLE ROW LEVEL SECURITY;
CREATE POLICY movimientos_select ON public.movimientos FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY movimientos_insert ON public.movimientos FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY movimientos_delete ON public.movimientos FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE INDEX movimientos_owner_fecha ON public.movimientos(user_id,fecha);
CREATE TABLE public.actividades (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL DEFAULT auth.uid(),
 fecha date NOT NULL,
 actividad text NOT NULL,
 lote text NOT NULL DEFAULT '',
 trabajadores numeric NOT NULL DEFAULT 0 CHECK (trabajadores >= 0),
 jornales numeric NOT NULL DEFAULT 0 CHECK (jornales >= 0),
 cantidad numeric NOT NULL DEFAULT 0 CHECK (cantidad >= 0),
 unidad text NOT NULL DEFAULT 'kg',
 costo numeric NOT NULL DEFAULT 0 CHECK (costo >= 0),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, DELETE ON public.actividades TO authenticated;
GRANT ALL ON public.actividades TO service_role;
ALTER TABLE public.actividades ENABLE ROW LEVEL SECURITY;
CREATE POLICY actividades_select ON public.actividades FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY actividades_insert ON public.actividades FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY actividades_delete ON public.actividades FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE INDEX actividades_owner_fecha ON public.actividades(user_id,fecha);