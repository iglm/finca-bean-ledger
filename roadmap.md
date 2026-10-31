# Finca Cafetera v2
- [x] Mini-ronda: planilla 100 kg y pase 100 kg verificados por separado: 40 → 60 kg CPS a factor 5; aviso de duplicación visible, costo real sin cambios.
- [x] Mini-ronda: Excel/PDF descargados con confirmación, incluso con calidad antigua inválida; ejemplos de prueba 80/10/5/5 suman 100 %. El invitado real empieza vacío, sin semilla automática; registros personales intactos.
- [x] Pulir captura: Inkling fijo y un único respaldo gratuito Gemma 4 31B, explicación, temperatura cero y modelo visible; protecciones verificadas en pruebas.
- [ ] Verificar valores reales del texto de ejemplo con IA: Inkling rechazó el uso por restricción de OpenRouter (403, solo aplicaciones autorizadas); respaldo Gemma limitado temporalmente por el proveedor (429). No hubo borradores ni guardado.
- [x] Unificar errores claros y verificar suma de calidades en el asistente: mensaje español sin JSON y confirmación bloqueada.
- [x] Mejorar formatos Excel compatibles y verificar importación y guardado de actividad de $120.000 como invitado.
- [x] Confirmar descargas, estructurar informe PDF con totales y revisar CPS equivalente y textos pegados; pase de 100 kg suma 20 kg (40 → 60) en el Panel, sin sumar secado.
- [x] Quitar domicilio público y hacer visible la creación de fincas y lotes.
- [x] Integrar captura de todos los registros con IA gratuita de OpenRouter y revisión antes de guardar; conexión y respuesta FREE verificadas.
- [x] Restringir OpenRouter a modelos FREE exclusivamente, sin sustitución por modelos de pago.
- [x] Añadir informes descargables Excel/PDF, formatos para llenar y carga de archivos con revisión; descargas e importación Excel verificadas como invitado, extracción de PDF con texto verificada.
- [ ] Verificar captura IA y guardado de sus resultados dentro de una cuenta: pendiente iniciar sesión en la vista previa (la cuenta del solicitante no pudo obtenerse automáticamente).
- [x] Incorporar política de privacidad entregada el 30/10/2026 y contacto mateotabares7@gmail.com, conciliando su texto con acceso compartido y transferencia voluntaria de invitado.
- [x] Revisar hoja-cafetera-limpia.xlsx y extraer catálogo; no atribuir normas inexistentes a la fuente.
- [x] Implementar parámetros por finca, ámbitos y periodos comunes, curva de producción y cálculos v2.
- [x] Implementar pases, tiquetes, presupuesto de labores, ITEC, floración, flujo y renovación.
- [x] Editar, respaldar/restaurar, transferir datos de invitado y sincronizar sin conexión: verificado de punta a punta (finca, lote, parámetros, pase, venta, importación de invitado, descarga de respaldo y cola offline).
- [x] Añadir presentación, ayuda, privacidad y términos; contacto público incorporado.
- [ ] Verificar reglas de cálculo y flujos completos en celular y escritorio.

# Cuentas y registros privados
- [x] Permitir acceso como invitado sin cuenta, con registros locales separados y verificar el flujo.
- [x] Habilitar cuentas y recuperación de contraseña.
- [x] Guardar movimientos y actividades por usuario con protección de acceso.
- [x] Verificar guardado, cierre de sesión y separación entre cuentas.

# 30 mejoras de la finca
- [x] Lotes con variedad, densidad, edad y área; fincas múltiples; historial agronómico.
- [x] Recolectores con tarifa, planilla diaria y liquidación semanal.
- [x] Calidad (verde/brocado/pasilla), beneficio y secado con factor de rendimiento, cierre de cosecha.
- [x] Cuentas por pagar, presupuesto vs gasto real, comparativo anual, costo por arroba y punto de equilibrio.
- [x] Inventario de insumos con alertas de stock y dosis por árbol.
- [x] Planificador de labores, lluvias, cuaderno de campo.
- [x] Edición y duplicación de movimientos y actividades; filtros por fecha, lote y categoría.
- [x] Exportación CSV e impresión del resumen; gráficos de gastos e ingresos.
- [x] Comprobantes adjuntos (foto/PDF) privados por usuario.
- [x] Roles propietario/mayordomo (tabla y asignación automática de propietario).
- [x] App instalable (PWA) con soporte offline de la interfaz.
- [x] Verificar en la vista previa el guardado en fincas/lotes, parámetros, pases de cosecha y ventas.
- [ ] Verificar en la vista previa el guardado en calidad, inventario, recolección, presupuesto/ITEC, floración, renovación, lluvias, adjuntos y acceso de mayordomo.
- [x] Sincronización offline de registros pendientes (guardar sin internet y enviar al volver).
- [x] Compartir una finca entre propietario y mayordomo (acceso multiusuario a los mismos datos).

# Ronda 2 (correcciones)
- [x] Costo real unificado + costos por carga/kg/arroba + botón Conciliar registros anteriores
- [x] Ventas con unidad kg/arrobas/cargas
- [x] Error de calidad en español y rango 0–100
- [x] Avisos de parámetros en flujo y presupuesto vs real
- [x] Fechas de liquidación semanal en dd/mm/aaaa
- [x] Indicador permanente de conexión en el encabezado
- [x] Ocultar insignia de Lovable en producción

# Ronda 3 (correcciones)
- [x] Costo real incluye registros sin lote asignado, con línea «Sin lote asignado: $X» (verificado: $180.000 y $1.125.000/carga con labor sin lote)
- [x] Eje del gráfico histórico en español («oct de 2026»), sin formato año-mes
- [x] Contador real de cambios pendientes en el indicador de conexión (verificado: sube sin red, baja a cero al sincronizar)
