import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearch } from '@tanstack/react-router';
import { oauthReturnPath } from '@/lib/oauth-return-path';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable/index';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Coffee, LogIn } from 'lucide-react';
import '@lovable.dev/cloud-auth-js/styles.css';

export function AuthForm() {
  const navigate = useNavigate();
  const rawNext = (useSearch({ strict: false }) as { next?: string }).next;
  const next = rawNext ? oauthReturnPath(rawNext) : '';
  const goNext = () => next && next !== '/' ? (window.location.href = next, Promise.resolve()) : navigate({ to: '/dashboard', replace: true });
  const backUrl = next && next !== '/' ? new URL(next, window.location.origin).href : window.location.origin;
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  useEffect(() => { supabase.auth.getUser().then(({ data }) => { if (data.user) void goNext(); }); }, [navigate]);
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(''); setMessage('');
    try {
      if (mode === 'forgot') {
        const result = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
        if (result.error) throw result.error;
        setMessage('Si existe una cuenta con ese correo, recibirás un enlace para cambiar la contraseña.');
      } else if (mode === 'signup') {
        const result = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: backUrl } });
        if (result.error) throw result.error;
        if (result.data.session) await goNext();
        else setMessage('Revisa tu correo y confirma tu cuenta antes de iniciar sesión.');
      } else {
        const result = await supabase.auth.signInWithPassword({ email, password });
        if (result.error) throw result.error;
        await goNext();
      }
    } catch { setError(mode === 'login' ? 'No pudimos iniciar sesión. Revisa el correo, la contraseña y la confirmación de tu cuenta.' : 'No pudimos completar la solicitud. Revisa tus datos o inténtalo más tarde.'); }
    finally { setBusy(false); }
  }
  async function social(provider: 'google' | 'lovable') {
    setBusy(true); setError('');
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: backUrl });
      if (result.error) throw result.error;
      if (!result.redirected) await goNext();
    } catch (err) { console.error('[auth] social sign-in failed', err); setError('No pudimos conectar tu cuenta. Inténtalo de nuevo.'); }
    finally { setBusy(false); }
  }
  return <main className="min-h-screen bg-background px-4 py-12"><div className="mx-auto max-w-sm">
    <Coffee className="mb-4 size-10 text-primary" /><h1 className="font-serif text-3xl font-bold">Finca Cafetera</h1>
    <h2 className="mb-6 mt-6 text-xl font-semibold">{mode === 'signup' ? 'Crear cuenta' : mode === 'forgot' ? 'Recuperar contraseña' : 'Iniciar sesión'}</h2>
    <form onSubmit={submit} className="space-y-4">
      <label className="block space-y-2 text-sm">Correo electrónico<Input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
      {mode !== 'forgot' && <label className="block space-y-2 text-sm">Contraseña<Input type="password" minLength={8} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} required value={password} onChange={e => setPassword(e.target.value)} /></label>}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}{message && <p role="status" className="text-sm text-success">{message}</p>}
      <Button className="w-full" disabled={busy}><LogIn />{busy ? 'Procesando…' : mode === 'signup' ? 'Crear cuenta' : mode === 'forgot' ? 'Enviar enlace' : 'Ingresar'}</Button>
    </form>
    {mode !== 'forgot' && <div className="mt-5 space-y-3"><Button variant="outline" className="w-full" disabled={busy} onClick={() => social('google')}>Continuar con Google</Button></div>}
    <div className="mt-5 flex flex-wrap justify-center gap-2"><Button variant="link" disabled={busy} onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setMessage(''); setError(''); }}>{mode === 'login' ? 'Crear una cuenta' : 'Volver a iniciar sesión'}</Button>{mode === 'login' && <Button variant="link" disabled={busy} onClick={() => { setMode('forgot'); setMessage(''); setError(''); }}>Olvidé mi contraseña</Button>}</div>
    <div className="mt-6 border-t pt-5"><Button asChild variant="outline" className="w-full"><Link to="/invitado">Entrar como invitado</Link></Button><p className="mt-2 text-center text-xs text-muted-foreground">Sin cuenta. Tus registros quedan solo en este dispositivo.</p></div>
  </div></main>;
}