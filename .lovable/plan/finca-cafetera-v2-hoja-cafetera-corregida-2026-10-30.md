# Finca Cafetera v2 — Hoja Cafetera corregida

## Objetivo
Evolucionar el libro actual hacia las 12 pantallas solicitadas usando **hoja-cafetera-limpia.xlsx como fuente**, sin perder registros ni romper el acceso como invitado, las cuentas, la colaboración o el trabajo sin conexión. Primero se construyen los datos y cálculos comunes; después se conectan las pantallas. Diseño primero para celular, en español, COP colombiano y fechas dd/mm/aaaa.

## Fuente y decisiones de cálculo
- Extraer las 28 labores, fases, frecuencias, jornales/ha, insumos/ha y sugerencias del Planificador Cafetero, con referencia de hoja y fila. Conservar estos valores como referencias editables, no como constantes de fórmulas ni recomendaciones verificadas por Cenicafé.
- La especificación corregida prevalece sobre totales demostrativos y contradicciones del archivo. No importar los números de ejemplo como resultados reales del usuario.
- Documentar las correspondencias entre labores y rubros M/I. Normas ITEC o meses no presentes inequívocamente en el archivo quedan pendientes de completar: nunca inventarlos ni mostrar una auditoría aparentemente válida sin norma.
- Producción estimada, cereza cosechada equivalente a CPS, CPS procesado y café vendido se muestran separados. No sumar cosecha y ventas como si fueran dos producciones.
- Todo total comparte finca/lote y periodo. Registros antiguos sin atribución suficiente permanecen visibles como **sin clasificar**, sin convertirlos silenciosamente en datos de una finca.
- Un gasto, jornal o venta registrado también como movimiento no se cuenta dos veces; distinguir costo causado y pago efectivo.

## Bloque 1 — Datos seguros y base de cálculo
1. Conservar los datos existentes mediante cambios aditivos y exportación completa previa a su reclasificación.
2. Ampliar fincas y lotes: caficultor, municipio, altitud, renovación, expansión, año/edad, estado, tipo de renovación, población calculada.
3. Añadir parámetros por finca con valor, vigencia y fuente, excepciones por lote y curva de producción editable. Usar los valores iniciales de la especificación; precio FNC y jornal requieren entrada del usuario y no una cotización ficticia.
4. Crear selector común de finca/lote y periodo; aplicar su filtro a todos los cálculos relacionados.
5. Centralizar conversiones, densidad ponderada, producción, costos, equilibrio, B/C, margen y variaciones. Ausencia de datos o denominador cero se muestra como no calculable, no como rentabilidad cero.

## Bloque 2 — Cosecha, labores, gastos y ventas reales
1. **Cosecha:** pases con lote obligatorio, tipo, responsable, tarifa general y detalle por recolector; equivalencias y costo en vivo. Conservar la planilla y liquidación semanal actuales. Añadir registro rápido de campo con pocos campos grandes.
2. **Labores e ITEC:** catálogo, cantidad/unidad, jornales reales, responsable y modalidad; auditoría inmediata con norma estructurada, desviación, impacto, calificación y eficiencia. Producto, dosis y carencia obligatorios cuando corresponda a aplicación fitosanitaria.
3. **Gastos:** administración e infraestructura con rubro, detalle, beneficiario/factura, ámbito y monto.
4. **Ventas:** tiquetes, comprador, lote/ámbito, tipo de café, kg/arrobas/cargas, base, bonificación y deducciones. CPS y pasilla tienen resúmenes separados y promedios ponderados por volumen. Precio FNC de referencia con fecha y fuente ingresadas, sin fingir actualización automática.
5. Completar Editar en entidades actuales; endurecer Calidad (porcentajes y suma); diferenciar beneficio, secado y trilla, incluyendo humedad inicial/final en secado.

## Bloque 3 — Presupuesto y planificación
1. **Presupuesto de Labores:** 28 labores en cinco fases, selección lote/finca y establecido/siembra nueva; frecuencias, área y parámetros vigentes. Excluir fases 1/2 en establecido y añadir enmiendas de sostenimiento como labor de fase 3 independiente.
2. Mostrar qué costos se incluyen y si el costo por carga/kg/arroba utiliza producción estimada o real. El costo real integra labores, cosecha y gastos sin duplicar pagos.
3. **Flujo de Caja:** 12 meses derivados, distribución editable que sume 100 %, saldo inicial y umbral de liquidez editables. Número de pagos igual a frecuencia; pagos solo en sus meses elegidos. Separar proyección de flujo real y derivar semáforos/estrategias del saldo.
4. **Floración y Calendario:** hitos a 50, 60, 120, 130, 196, 224 y 245 días, lluvias y calculadora de fertilizante con bultos de 50 kg, inversión, costo/carga y lucro cesante con supuesto visible.
5. **Presupuesto vs. Real:** mismo ámbito y periodo, rubros M/I, ejecución menos presupuesto, variación %, semáforo y costos/ha y carga. Presupuesto cero con ejecución positiva se señala sin dividir por cero.
6. **Renovación y Expansión:** proyección a siete años desde lotes, acciones y curva; costos desde presupuesto, no importes fijos por hectárea. B/C, margen y payback calculados; si no se recupera la inversión dentro del ciclo, indicarlo.

## Bloque 4 — Pantallas y producto propio
- Organizar Panel, Mi Finca y Lotes, Presupuesto de Labores, Flujo de Caja, Floración y Calendario, Cosecha, Labores e ITEC, Gastos, Ventas, Presupuesto vs. Real, Renovación y Expansión, Ayuda y Glosario. Conservar acceso a inventario, calidad, ajustes y registros anteriores.
- Panel con unidades claras, estimado vs. real, ventas netas, utilidad, indicadores calculados, densidad, comparativo y liquidez; periodo visible sin ambigüedad.
- Mejorar tablas, gráficos con etiquetas completas, formularios grandes y navegación de celular.
- Guía inicial para finca → lote → primera cosecha; ejemplos exclusivamente mediante botón voluntario y claramente separados de registros reales.
- Presentación pública breve con imagen cafetera, acceso y tres beneficios; Ayuda/Contacto, Privacidad y Términos públicos con **Lucas Mateo Tabares Franco** como responsable.
- El correo público de contacto queda pendiente de suministro, sin inventar uno. Los textos legales son una base para revisión, no una certificación de cumplimiento de Google Play.
- Quitar textos/botones visibles del constructor y conservar Google/correo e invitado. Gestionar por separado la insignia de plataforma si su retirada requiere una opción del plan o permiso.

## Bloque 5 — Respaldo, invitado y conexión
1. Respaldo completo versionado en un archivo: todas las entidades y sus relaciones; excluir credenciales y permisos de otros usuarios. Indicar si incluye adjuntos o solo sus referencias, sin prometer una copia de fotos inexistente.
2. Restauración validada con vista previa, manejo de duplicados y conservación de una copia anterior; nunca ejecutar contenido del archivo ni aceptar propietarios/permisos proporcionados por él.
3. Transferir datos de invitado solo después de iniciar sesión y confirmar destino/contenido. Conservar la copia local hasta verificar guardado completo; nunca importar por el mero hecho de iniciar sesión.
4. Reforzar sincronización: identificadores persistentes e inserciones idempotentes, relaciones de registros creados sin señal, bloqueo de envíos simultáneos y retención de errores para corregirlos. Nada de descartar cambios fallidos silenciosamente.
5. Mostrar Sin conexión — guardado en este dispositivo, pendientes, sincronizando y sincronizado; advertencia de pérdida para invitado. Mantener propietario/mayordomo y restricciones de borrado.

## Detalles técnicos
- Mantener TanStack Start, pantallas modulares actuales y funciones de servidor autenticadas con el cliente RLS del usuario. Cambios de esquema mediante migraciones aditivas con permisos y políticas para propietario/mayordomo.
- Extender los esquemas compartidos de validación y el mapa CRUD para nuevos registros; integrar esos mismos modelos en invitado y cola offline.
- Mantener fórmulas puras y pruebas de reglas separadas de la interfaz. Añadir vínculos de origen para conciliación y evitar doble contabilización.
- Mantener una sola inscripción PWA y las rutas privadas bajo el diseño autenticado actual. Metadatos propios en cada página pública y de contenido.

## Verificación por bloque
- Pruebas con cifras concretas: 125 kg = 1 carga = 10 arrobas; densidad ponderada; curva por edad; ámbitos y periodos aislados; calidad válida/inválida; jornal vigente; ITEC y umbrales.
- Ejemplo integrado: costo por carga del Panel coincide con presupuesto del mismo ámbito; B/C cambia al cambiar precio; frecuencia de fertilización 2 genera exactamente dos pagos; CPS y pasilla no se mezclan.
- Probar creación/edición y lectura posterior con cuenta real; propietario/mayordomo; invitado y transferencia voluntaria; respaldo/restauración; registros relacionados sin señal y reconexión sin pérdidas ni duplicados.
- Revisar celular y escritorio, gráficos legibles, sin superposición; comprobar errores y pruebas antes de declarar cada bloque terminado.

## Pendiente del usuario
Solo falta el **correo público de contacto** para completar Ayuda y los documentos legales; el resto puede avanzar con la hoja adjunta.