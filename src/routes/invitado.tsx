import { createFileRoute } from '@tanstack/react-router';
import { FarmLedger } from '@/components/farm-ledger';
import { guestFarmQueryOptions } from '@/lib/guest-farm';

export const Route = createFileRoute('/invitado')({
  ssr: false,
  head: () => ({ meta: [{ title: 'Invitado — Finca Cafetera' }, { name: 'description', content: 'Registra ingresos, egresos y actividades sin cuenta en este dispositivo.' }, { property: 'og:title', content: 'Invitado — Finca Cafetera' }, { property: 'og:description', content: 'Libro local de la finca sin necesidad de iniciar sesión.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(guestFarmQueryOptions),
  component: () => <FarmLedger guest />,
});