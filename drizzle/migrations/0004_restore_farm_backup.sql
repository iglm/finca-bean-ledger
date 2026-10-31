CREATE OR REPLACE FUNCTION public.restore_farm_v2(payload jsonb) RETURNS integer LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE t text; row jsonb; cols text; vals text; uid uuid:=auth.uid(); total integer:=0; imported integer;
BEGIN
 IF uid IS NULL OR public.aceptar_invitacion() IS NOT NULL THEN RAISE EXCEPTION 'Solo el propietario puede restaurar'; END IF;
 IF (payload->>'version')::int <> 2 THEN RAISE EXCEPTION 'Versión de respaldo inválida'; END IF;
 FOREACH t IN ARRAY ARRAY['fincas','lotes','recolectores','inventario_insumos','movimientos','actividades','historial_agronomico','recoleccion_diaria','liquidaciones','calidad_cafe','beneficio_secado','cuentas_por_pagar','presupuestos','dosis_insumos','planificador_labores','lluvias','cosechas','registros_v2'] LOOP
 FOR row IN SELECT value FROM jsonb_array_elements(COALESCE(payload->'tables'->t,'[]'::jsonb)) LOOP
 row := (row-'user_id'-'created_at') || jsonb_build_object('user_id',uid);
 SELECT string_agg(format('%I',key),','),string_agg(format('(jsonb_populate_record(NULL::public.%I,$1)).%I',t,key),',') INTO cols,vals FROM jsonb_object_keys(row) key WHERE EXISTS(SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name=t AND column_name=key);
 EXECUTE format('INSERT INTO public.%I (%s) SELECT %s ON CONFLICT(id) DO NOTHING',t,cols,vals) USING row;
 GET DIAGNOSTICS imported=ROW_COUNT; total:=total+imported;
 END LOOP;
 END LOOP;
 -- Inventory stock is restored as a snapshot; applying movement triggers again would double it.
 FOR row IN SELECT value FROM jsonb_array_elements(COALESCE(payload->'tables'->'movimientos_insumo','[]'::jsonb)) LOOP
 IF NOT EXISTS(SELECT 1 FROM public.movimientos_insumo WHERE id=(row->>'id')::uuid) THEN
 RAISE EXCEPTION 'El respaldo incluye movimientos de insumos nuevos; restaure primero sin ellos para evitar duplicar existencias';
 END IF;
 END LOOP;
 RETURN total;
END $$;
REVOKE ALL ON FUNCTION public.restore_farm_v2(jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.restore_farm_v2(jsonb) TO authenticated;
