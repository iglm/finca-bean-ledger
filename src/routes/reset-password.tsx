import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const Route = createFileRoute('/reset-password')({
  head: () => ({ meta: [{ title: 'Cambiar contraseña — Finca Cafetera' }, { name: 'description', content: 'Recupera el acceso a tus registros privados de la finca.' }, { property: 'og:title', content: 'Cambiar contraseña — Finca Cafetera' }, { property: 'og:description', content: 'Recuperación segura de tu cuenta de la finca.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: ResetPassword,
});
function ResetPassword() {
  const [valid, setValid] = useState(false); const [password, setPassword] = useState(''); const [confirmation, setConfirmation] = useState(''); const [busy, setBusy] = useState(false); const [done, setDone] = useState(false); const [error, setError] = useState('');
  useEffect(() => { const recovery = new URLSearchParams(window.location.hash.slice(1)).get('type') === 'recovery'; supabase.auth.getUser().then(({ data }) => setValid((recovery || sessionStorage.getItem('farm-password-recovery') === 'active') && !!data.user)); }, []);
  async function submit(e: FormEvent) { e.preventDefault(); if (password !== confirmation) { setError('Las contraseñas no coinciden.'); return; } setBusy(true); setError(''); const result = await supabase.auth.updateUser({ password }); setBusy(false); if (result.error) setError('No se pudo cambiar la contraseña. Solicita un nuevo enlace.'); else { sessionStorage.removeItem('farm-password-recovery'); setDone(true); } }
  return <main className="mx-auto max-w-sm px-4 py-12"><h1 className="mb-6 font-serif text-3xl font-bold">Cambiar contraseña</h1>{done ? <p role="status">Tu contraseña se actualizó.</p> : valid ? <form onSubmit={submit} className="space-y-4"><label className="block text-sm">Nueva contraseña<Input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e => setPassword(e.target.value)} /></label><label className="block text-sm">Confirmar contraseña<Input type="password" autoComplete="new-password" minLength={8} required value={confirmation} onChange={e => setConfirmation(e.target.value)} /></label>{error && <p role="alert" className="text-destructive">{error}</p>}<Button disabled={busy}>{busy ? 'Guardando…' : 'Guardar contraseña'}</Button></form> : <p>Abre el enlace de recuperación enviado a tu correo. Si venció, solicita uno nuevo.</p>}<Button asChild variant="link" className="mt-4"><Link to="/auth">Volver a mi cuenta</Link></Button></main>;
}