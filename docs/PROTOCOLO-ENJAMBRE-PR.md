# Protocolo de entregas del enjambre por pull requests

Aprobado por Lucas el 2026-11-01 como punto 3 del plan de GitHub. Regla central:
**el enjambre nunca escribe directo a `main`. Todo trabajo llega como rama +
pull request revisable.**

## Flujo

1. **Rama por tarea.** Nombre: `oc/<tarea-corta>` para obreras OpenCode,
   `hermes/<tarea-corta>` para Hermes, `docs/<tema>` para documentación.
2. **Pull request con evidencia.** El cuerpo del PR trae: qué se pidió, qué se
   entregó, cómo se verificó (comando o prueba) y qué quedó sin verificar.
   Una entrega sin evidencia verificable se devuelve.
3. **Puntaje del portero.** El despachador puntúa la entrega con el sistema de
   jueces antes de abrir el PR. Roja (<0,55): no se abre PR; la tarea se
   reencola una vez con las objeciones.
4. **Revisión de Muse.** Muse revisa el diff contra la fuente (números,
   archivos y afirmaciones) antes de recomendar el merge. Lo sensible
   (dinero, salud, derecho, credenciales) nunca viaja por un PR de obrera.
5. **Merge: solo Lucas o Muse con su visto bueno.** Las obreras no fusionan,
   no borran ramas ajenas y no tocan `.github/workflows/` (la plataforma
   tampoco se lo permite a la app de GitHub: esos archivos los pega Lucas).

## Alcance

- Aplica a los repos de **apps y libros** del plan (finca-bean-ledger y los que
  se creen por proyecto). El repo «enjambre» queda fuera hasta orden expresa.
- Los artefactos para productores (paquetes de Release, fichas) salen de
  `main` ya fusionado, nunca de una rama de obrera.

## Demostración

PR #1 de finca-bean-ledger (Dependabot, 2026-11-01): rama `demo/dependabot`
→ PR → revisión → merge. Este mismo documento entra por el mismo flujo.
