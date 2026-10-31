// Registro del service worker solo en la app publicada; nunca en dev ni en vistas previas de Lovable.
const PREVIEW_LABEL = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;

function esVistaPrevia(hostname: string): boolean {
  const h = hostname.toLowerCase();
  for (const dominio of ['.lovable.app', '.gpt-eng.com', '.gptengineer.run']) {
    if (h.endsWith(dominio)) {
      const label = h.slice(0, -dominio.length).split('.')[0] ?? '';
      if (PREVIEW_LABEL.test(label)) return true;
      if (label === `project--4407074e-35e9-49cf-8a95-ff4f54ab1e44-dev`) return true;
    }
  }
  if (h === 'lovableproject.com' || h.endsWith('.lovableproject.com')) return true;
  if (h === 'lovableproject-dev.com' || h.endsWith('.lovableproject-dev.com')) return true;
  if (h === 'beta.lovable.dev' || h.endsWith('.beta.lovable.dev')) return true;
  return false;
}

async function desregistrar() {
  if (!('serviceWorker' in navigator)) return;
  const regs = await navigator.serviceWorker.getRegistrations();
  await Promise.all(regs.filter((r) => r.active?.scriptURL.endsWith('/sw.js')).map((r) => r.unregister()));
}

export async function registrarServiceWorker() {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
  const bloqueado =
    !import.meta.env.PROD ||
    window.self !== window.top ||
    esVistaPrevia(window.location.hostname) ||
    new URLSearchParams(window.location.search).get('sw') === 'off';
  if (bloqueado) {
    await desregistrar();
    return;
  }
  const { registerSW } = await import('virtual:pwa-register');
  registerSW({ immediate: true });
}
