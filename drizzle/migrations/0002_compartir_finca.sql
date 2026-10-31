CREATE TABLE public.miembros_finca (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  email text NOT NULL,
  member_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (owner_id, email)
);
CREATE UNIQUE INDEX miembros_finca_member_unique ON public.miembros_finca(member_id) WHERE member_id IS NOT NULL;
GRANT SELECT, INSERT, DELETE ON public.miembros_finca TO authenticated;
GRANT ALL ON public.miembros_finca TO service_role;
ALTER TABLE public.miembros_finca ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.es_miembro(_owner uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.miembros_finca WHERE owner_id = _owner AND member_id = auth.uid())
$$;

CREATE OR REPLACE FUNCTION public.aceptar_invitacion()
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _owner uuid;
BEGIN
  SELECT owner_id INTO _owner FROM public.miembros_finca WHERE member_id = auth.uid() LIMIT 1;
  IF _owner IS NOT NULL THEN RETURN _owner; END IF;
  UPDATE public.miembros_finca SET member_id = auth.uid()
   WHERE id = (SELECT id FROM public.miembros_finca
               WHERE member_id IS NULL AND lower(email) = lower(coalesce(auth.jwt()->>'email',''))
                 AND owner_id <> auth.uid() ORDER BY created_at LIMIT 1)
  RETURNING owner_id INTO _owner;
  RETURN _owner;
END $$;
REVOKE EXECUTE ON FUNCTION public.aceptar_invitacion() FROM anon, public;
GRANT EXECUTE ON FUNCTION public.aceptar_invitacion() TO authenticated;

CREATE POLICY miembros_owner_all_select ON public.miembros_finca FOR SELECT TO authenticated USING (owner_id = auth.uid() OR member_id = auth.uid());
CREATE POLICY miembros_owner_insert ON public.miembros_finca FOR INSERT TO authenticated WITH CHECK (owner_id = auth.uid() AND member_id IS NULL);
CREATE POLICY miembros_delete ON public.miembros_finca FOR DELETE TO authenticated USING (owner_id = auth.uid() OR member_id = auth.uid());

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['movimientos','actividades','fincas','lotes','historial_agronomico','recolectores','recoleccion_diaria','liquidaciones','calidad_cafe','beneficio_secado','cuentas_por_pagar','presupuestos','inventario_insumos','movimientos_insumo','dosis_insumos','planificador_labores','lluvias','cosechas'] LOOP
    EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT TO authenticated USING (public.es_miembro(user_id))', t || '_miembro_select', t);
    EXECUTE format('CREATE POLICY %I ON public.%I FOR INSERT TO authenticated WITH CHECK (public.es_miembro(user_id))', t || '_miembro_insert', t);
    EXECUTE format('CREATE POLICY %I ON public.%I FOR UPDATE TO authenticated USING (public.es_miembro(user_id)) WITH CHECK (public.es_miembro(user_id))', t || '_miembro_update', t);
  END LOOP;
END $$;
CREATE POLICY configuracion_miembro_select ON public.configuracion FOR SELECT TO authenticated USING (public.es_miembro(user_id));

CREATE POLICY comprobantes_compartidos_select ON storage.objects FOR SELECT TO authenticated USING (
  bucket_id = 'comprobantes' AND EXISTS (
    SELECT 1 FROM public.miembros_finca m
    WHERE (m.owner_id = auth.uid() AND m.member_id::text = (storage.foldername(name))[1])
       OR (m.member_id = auth.uid() AND m.owner_id::text = (storage.foldername(name))[1])
  )
);