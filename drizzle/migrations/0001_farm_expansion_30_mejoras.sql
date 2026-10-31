
-- Roles de usuario (propietario / mayordomo)
CREATE TYPE public.app_role AS ENUM ('propietario', 'mayordomo');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY user_roles_select ON public.user_roles FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE OR REPLACE FUNCTION public.assign_default_role()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'propietario') ON CONFLICT DO NOTHING;
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_created_role AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.assign_default_role();

-- Fincas y lotes
CREATE TABLE public.fincas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  nombre text NOT NULL,
  ubicacion text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.fincas TO authenticated;
GRANT ALL ON public.fincas TO service_role;
ALTER TABLE public.fincas ENABLE ROW LEVEL SECURITY;
CREATE POLICY fincas_select ON public.fincas FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY fincas_insert ON public.fincas FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY fincas_update ON public.fincas FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY fincas_delete ON public.fincas FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

CREATE TABLE public.lotes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  finca_id uuid REFERENCES public.fincas(id) ON DELETE CASCADE,
  nombre text NOT NULL,
  variedad text NOT NULL DEFAULT '',
  densidad_arboles numeric NOT NULL DEFAULT 0,
  edad_anios numeric NOT NULL DEFAULT 0,
  area_ha numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lotes TO authenticated;
GRANT ALL ON public.lotes TO service_role;
ALTER TABLE public.lotes ENABLE ROW LEVEL SECURITY;
CREATE POLICY lotes_select ON public.lotes FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY lotes_insert ON public.lotes FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY lotes_update ON public.lotes FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY lotes_delete ON public.lotes FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

CREATE TABLE public.historial_agronomico (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  lote_id uuid REFERENCES public.lotes(id) ON DELETE CASCADE,
  fecha date NOT NULL,
  tipo text NOT NULL,
  descripcion text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.historial_agronomico TO authenticated;
GRANT ALL ON public.historial_agronomico TO service_role;
ALTER TABLE public.historial_agronomico ENABLE ROW LEVEL SECURITY;
CREATE POLICY historial_select ON public.historial_agronomico FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY historial_insert ON public.historial_agronomico FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY historial_update ON public.historial_agronomico FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY historial_delete ON public.historial_agronomico FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

-- Recolectores, planilla diaria y liquidaciones
CREATE TABLE public.recolectores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  nombre text NOT NULL,
  tarifa_kg numeric NOT NULL DEFAULT 0,
  activo boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.recolectores TO authenticated;
GRANT ALL ON public.recolectores TO service_role;
ALTER TABLE public.recolectores ENABLE ROW LEVEL SECURITY;
CREATE POLICY recolectores_select ON public.recolectores FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY recolectores_insert ON public.recolectores FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY recolectores_update ON public.recolectores FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY recolectores_delete ON public.recolectores FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

CREATE TABLE public.recoleccion_diaria (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  recolector_id uuid REFERENCES public.recolectores(id) ON DELETE CASCADE,
  lote_id uuid REFERENCES public.lotes(id) ON DELETE SET NULL,
  fecha date NOT NULL,
  kilos numeric NOT NULL DEFAULT 0,
  tarifa_kg numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.recoleccion_diaria TO authenticated;
GRANT ALL ON public.recoleccion_diaria TO service_role;
ALTER TABLE public.recoleccion_diaria ENABLE ROW LEVEL SECURITY;
CREATE POLICY recoleccion_select ON public.recoleccion_diaria FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY recoleccion_insert ON public.recoleccion_diaria FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY recoleccion_update ON public.recoleccion_diaria FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY recoleccion_delete ON public.recoleccion_diaria FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

CREATE TABLE public.liquidaciones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  recolector_id uuid REFERENCES public.recolectores(id) ON DELETE CASCADE,
  semana_inicio date NOT NULL,
  semana_fin date NOT NULL,
  total_kilos numeric NOT NULL DEFAULT 0,
  total_pagar numeric NOT NULL DEFAULT 0,
  pagada boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.liquidaciones TO authenticated;
GRANT ALL ON public.liquidaciones TO service_role;
ALTER TABLE public.liquidaciones ENABLE ROW LEVEL SECURITY;
CREATE POLICY liquidaciones_select ON public.liquidaciones FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY liquidaciones_insert ON public.liquidaciones FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY liquidaciones_update ON public.liquidaciones FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY liquidaciones_delete ON public.liquidaciones FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

-- Calidad, beneficio y secado
CREATE TABLE public.calidad_cafe (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  lote_id uuid REFERENCES public.lotes(id) ON DELETE SET NULL,
  fecha date NOT NULL,
  pct_verde numeric NOT NULL DEFAULT 0,
  pct_brocado numeric NOT NULL DEFAULT 0,
  pct_pasilla numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.calidad_cafe TO authenticated;
GRANT ALL ON public.calidad_cafe TO service_role;
ALTER TABLE public.calidad_cafe ENABLE ROW LEVEL SECURITY;
CREATE POLICY calidad_select ON public.calidad_cafe FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY calidad_insert ON public.calidad_cafe FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY calidad_update ON public.calidad_cafe FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY calidad_delete ON public.calidad_cafe FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

CREATE TABLE public.beneficio_secado (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  lote_id uuid REFERENCES public.lotes(id) ON DELETE SET NULL,
  fecha_inicio date NOT NULL,
  fecha_fin date,
  proceso text NOT NULL DEFAULT 'Beneficio',
  kg_entrada numeric NOT NULL DEFAULT 0,
  kg_salida numeric NOT NULL DEFAULT 0,
  notas text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.beneficio_secado TO authenticated;
GRANT ALL ON public.beneficio_secado TO service_role;
ALTER TABLE public.beneficio_secado ENABLE ROW LEVEL SECURITY;
CREATE POLICY beneficio_select ON public.beneficio_secado FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY beneficio_insert ON public.beneficio_secado FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY beneficio_update ON public.beneficio_secado FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY beneficio_delete ON public.beneficio_secado FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

-- Finanzas: cuentas por pagar y presupuesto
CREATE TABLE public.cuentas_por_pagar (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  proveedor text NOT NULL,
  descripcion text NOT NULL DEFAULT '',
  valor numeric NOT NULL DEFAULT 0,
  fecha_vencimiento date,
  pagada boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cuentas_por_pagar TO authenticated;
GRANT ALL ON public.cuentas_por_pagar TO service_role;
ALTER TABLE public.cuentas_por_pagar ENABLE ROW LEVEL SECURITY;
CREATE POLICY cuentas_select ON public.cuentas_por_pagar FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY cuentas_insert ON public.cuentas_por_pagar FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY cuentas_update ON public.cuentas_por_pagar FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY cuentas_delete ON public.cuentas_por_pagar FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

CREATE TABLE public.presupuestos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  categoria text NOT NULL,
  mes text NOT NULL,
  valor numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, categoria, mes)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.presupuestos TO authenticated;
GRANT ALL ON public.presupuestos TO service_role;
ALTER TABLE public.presupuestos ENABLE ROW LEVEL SECURITY;
CREATE POLICY presupuestos_select ON public.presupuestos FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY presupuestos_insert ON public.presupuestos FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY presupuestos_update ON public.presupuestos FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY presupuestos_delete ON public.presupuestos FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

-- Inventario de insumos
CREATE TABLE public.inventario_insumos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  nombre text NOT NULL,
  unidad text NOT NULL DEFAULT 'kg',
  stock numeric NOT NULL DEFAULT 0,
  stock_minimo numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.inventario_insumos TO authenticated;
GRANT ALL ON public.inventario_insumos TO service_role;
ALTER TABLE public.inventario_insumos ENABLE ROW LEVEL SECURITY;
CREATE POLICY insumos_select ON public.inventario_insumos FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY insumos_insert ON public.inventario_insumos FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY insumos_update ON public.inventario_insumos FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY insumos_delete ON public.inventario_insumos FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

CREATE TABLE public.movimientos_insumo (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  insumo_id uuid REFERENCES public.inventario_insumos(id) ON DELETE CASCADE,
  fecha date NOT NULL,
  tipo text NOT NULL,
  cantidad numeric NOT NULL DEFAULT 0,
  nota text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.movimientos_insumo TO authenticated;
GRANT ALL ON public.movimientos_insumo TO service_role;
ALTER TABLE public.movimientos_insumo ENABLE ROW LEVEL SECURITY;
CREATE POLICY movinsumo_select ON public.movimientos_insumo FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY movinsumo_insert ON public.movimientos_insumo FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY movinsumo_update ON public.movimientos_insumo FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY movinsumo_delete ON public.movimientos_insumo FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

CREATE OR REPLACE FUNCTION public.aplicar_movimiento_insumo()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.inventario_insumos SET stock = stock + CASE WHEN NEW.tipo = 'entrada' THEN NEW.cantidad ELSE -NEW.cantidad END WHERE id = NEW.insumo_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.inventario_insumos SET stock = stock - CASE WHEN OLD.tipo = 'entrada' THEN OLD.cantidad ELSE -OLD.cantidad END WHERE id = OLD.insumo_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$;
CREATE TRIGGER trg_mov_insumo AFTER INSERT OR DELETE ON public.movimientos_insumo FOR EACH ROW EXECUTE FUNCTION public.aplicar_movimiento_insumo();

CREATE TABLE public.dosis_insumos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  insumo_id uuid REFERENCES public.inventario_insumos(id) ON DELETE CASCADE,
  lote_id uuid REFERENCES public.lotes(id) ON DELETE SET NULL,
  fecha date NOT NULL,
  dosis_por_arbol numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.dosis_insumos TO authenticated;
GRANT ALL ON public.dosis_insumos TO service_role;
ALTER TABLE public.dosis_insumos ENABLE ROW LEVEL SECURITY;
CREATE POLICY dosis_select ON public.dosis_insumos FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY dosis_insert ON public.dosis_insumos FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY dosis_update ON public.dosis_insumos FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY dosis_delete ON public.dosis_insumos FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

-- Planificador, lluvias, cosechas y configuración
CREATE TABLE public.planificador_labores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  lote_id uuid REFERENCES public.lotes(id) ON DELETE SET NULL,
  fecha_programada date NOT NULL,
  labor text NOT NULL,
  estado text NOT NULL DEFAULT 'pendiente',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.planificador_labores TO authenticated;
GRANT ALL ON public.planificador_labores TO service_role;
ALTER TABLE public.planificador_labores ENABLE ROW LEVEL SECURITY;
CREATE POLICY plan_select ON public.planificador_labores FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY plan_insert ON public.planificador_labores FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY plan_update ON public.planificador_labores FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY plan_delete ON public.planificador_labores FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

CREATE TABLE public.lluvias (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  fecha date NOT NULL,
  mm numeric NOT NULL DEFAULT 0,
  lote_id uuid REFERENCES public.lotes(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lluvias TO authenticated;
GRANT ALL ON public.lluvias TO service_role;
ALTER TABLE public.lluvias ENABLE ROW LEVEL SECURITY;
CREATE POLICY lluvias_select ON public.lluvias FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY lluvias_insert ON public.lluvias FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY lluvias_update ON public.lluvias FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY lluvias_delete ON public.lluvias FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

CREATE TABLE public.cosechas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  nombre text NOT NULL,
  fecha_inicio date NOT NULL,
  fecha_fin date,
  cerrada boolean NOT NULL DEFAULT false,
  notas text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cosechas TO authenticated;
GRANT ALL ON public.cosechas TO service_role;
ALTER TABLE public.cosechas ENABLE ROW LEVEL SECURITY;
CREATE POLICY cosechas_select ON public.cosechas FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY cosechas_insert ON public.cosechas FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY cosechas_update ON public.cosechas FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY cosechas_delete ON public.cosechas FOR DELETE TO authenticated USING ((SELECT auth.uid()) = user_id);

CREATE TABLE public.configuracion (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() UNIQUE,
  tarifa_jornal numeric NOT NULL DEFAULT 0,
  precio_arroba numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.configuracion TO authenticated;
GRANT ALL ON public.configuracion TO service_role;
ALTER TABLE public.configuracion ENABLE ROW LEVEL SECURITY;
CREATE POLICY config_select ON public.configuracion FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY config_insert ON public.configuracion FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY config_update ON public.configuracion FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);

-- Vincular movimientos y actividades con lotes; permitir edición; adjuntos
ALTER TABLE public.movimientos ADD COLUMN lote_id uuid REFERENCES public.lotes(id) ON DELETE SET NULL;
ALTER TABLE public.movimientos ADD COLUMN adjunto_url text;
ALTER TABLE public.actividades ADD COLUMN lote_id uuid REFERENCES public.lotes(id) ON DELETE SET NULL;

CREATE POLICY movimientos_update ON public.movimientos FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY actividades_update ON public.actividades FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);

-- Comprobantes: cada usuario solo ve archivos de su propia carpeta
CREATE POLICY comprobantes_select ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'comprobantes' AND (storage.foldername(name))[1] = (SELECT auth.uid())::text);
CREATE POLICY comprobantes_insert ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'comprobantes' AND (storage.foldername(name))[1] = (SELECT auth.uid())::text);
CREATE POLICY comprobantes_update ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'comprobantes' AND (storage.foldername(name))[1] = (SELECT auth.uid())::text) WITH CHECK (bucket_id = 'comprobantes' AND (storage.foldername(name))[1] = (SELECT auth.uid())::text);
CREATE POLICY comprobantes_delete ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'comprobantes' AND (storage.foldername(name))[1] = (SELECT auth.uid())::text);
