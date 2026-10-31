CREATE OR REPLACE FUNCTION public.restore_farm_v2(payload jsonb) RETURNS integer LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE t text; row jsonb; cols text; vals text; uid uuid:=auth.uid(); total integer:=0; imported integer; delta numeric;
BEGIN
 IF uid IS NULL OR public.aceptar_invitacion() IS NOT NULL THEN RAISE EXCEPTION 'Solo el propietario puede restaurar'; END IF;
 IF (payload->>'version')::int <> 2 THEN RAISE EXCEPTION 'Versión de respaldo inválida'; END IF;
 FOREACH t IN ARRAY ARRAY['fincas','lotes','recolectores','inventario_insumos','movimientos','actividades','historial_agronomico','recoleccion_diaria','liquidaciones','calidad_cafe','beneficio_secado','cuentas_por_pagar','presupuestos','movimientos_insumo','dosis_insumos','planificador_labores','lluvias','cosechas','registros_v2'] LOOP
 FOR row IN SELECT value FROM jsonb_array_elements(COALESCE(payload->'tables'->t,'[]'::jsonb)) LOOP
 row := (row-'user_id'-'created_at') || jsonb_build_object('user_id',uid);
 IF t='inventario_insumos' THEN
 SELECT COALESCE(sum(CASE WHEN value->>'tipo'='entrada' THEN (value->>'cantidad')::numeric ELSE -(value->>'cantidad')::numeric END),0) INTO delta FROM jsonb_array_elements(COALESCE(payload->'tables'->'movimientos_insumo','[]'::jsonb)) WHERE value->>'insumo_id'=row->>'id';
 row:=jsonb_set(row,'{stock}',to_jsonb((row->>'stock')::numeric-delta));
 END IF;
 SELECT string_agg(format('%I',key),','),string_agg(format('(jsonb_populate_record(NULL::public.%I,$1)).%I',t,key),',') INTO cols,vals FROM jsonb_object_keys(row) key WHERE EXISTS(SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name=t AND column_name=key);
 EXECUTE format('INSERT INTO public.%I (%s) SELECT %s ON CONFLICT(id) DO NOTHING',t,cols,vals) USING row;
 GET DIAGNOSTICS imported=ROW_COUNT; total:=total+imported;
 END LOOP;
 END LOOP;
 RETURN total;
END $$;
REVOKE ALL ON FUNCTION public.restore_farm_v2(jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.restore_farm_v2(jsonb) TO authenticated;