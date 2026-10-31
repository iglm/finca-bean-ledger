import { z } from 'zod';

/** Safe, human-readable validation messages shared by account and local flows. */
export function mensajeAmable(error: unknown): string {
  const fallback = 'Revisa los valores del formulario: faltan datos o hay valores fuera de rango.';
  const issueMessage = (issue: { message?: unknown; code?: unknown; path?: unknown }) => {
    const message = typeof issue.message === 'string' ? issue.message : '';
    if (issue.code === 'custom' && message) return message;
    if (message && !/^(Invalid|Too |Expected|Required|Unrecognized)/.test(message)) return message;
    return fallback;
  };
  if (error instanceof z.ZodError) return Array.from(new Set(error.issues.map(issueMessage))).join(' ');
  const raw = error instanceof Error ? error.message : typeof error === 'string' ? error : '';
  if (!raw) return 'No se pudo completar la operación. Inténtalo de nuevo.';
  try {
    const parsed = JSON.parse(raw);
    const issues = Array.isArray(parsed) ? parsed : parsed?.issues;
    if (Array.isArray(issues)) return Array.from(new Set(issues.map(issueMessage))).join(' ') || fallback;
    if (typeof parsed?.message === 'string') return mensajeAmable(parsed.message);
    return fallback;
  } catch { /* Ordinary text, not serialized validation. */ }
  if (/Zod|Invalid input|invalid_type|too_big|too_small|Expected|Unexpected token/.test(raw)) return fallback;
  return raw;
}