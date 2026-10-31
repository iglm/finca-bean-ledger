import { createFileRoute } from '@tanstack/react-router';
import { FarmLedger } from '@/components/farm-ledger';
import { farmQueryOptions } from '@/lib/farm-query';
export const Route = createFileRoute('/_authenticated/dashboard')({
  head: () => ({ meta: [{ title: 'Mis registros — Finca Cafetera' }, { name: 'description', content: 'Ingresos, egresos, actividades y rendimiento de tu finca.' }, { property: 'og:title', content: 'Mis registros — Finca Cafetera' }, { property: 'og:description', content: 'El libro privado de tu finca cafetera.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(farmQueryOptions),
  component: FarmLedger,
});