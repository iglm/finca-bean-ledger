import { createFileRoute } from '@tanstack/react-router';
import { AuthForm } from '@/components/auth-form';
export const Route = createFileRoute('/auth')({
  validateSearch: (s: Record<string, unknown>): { next?: string } => (typeof s['next'] === 'string' ? { next: s['next'] } : {}),
  head: () => ({ meta: [{ title: 'Tu cuenta — Finca Cafetera' }, { name: 'description', content: 'Inicia sesión o crea una cuenta para guardar los registros de tu finca.' }, { property: 'og:title', content: 'Tu cuenta — Finca Cafetera' }, { property: 'og:description', content: 'Acceso a tus ingresos, egresos y actividades privados.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: AuthForm,
});