'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Mail } from 'lucide-react';
import { authService } from '@/services/authService';
import { useRoleStore } from '@/store/useRoleStore';
import { toast } from 'sonner';

export default function LoginPage() {
  const router = useRouter();
  const setSession = useRoleStore((s) => s.setSession);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (authService.isAuthenticated()) router.replace('/');
  }, [router]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await authService.login(email, password);
    setLoading(false);
    if (res.status === 200 && res.data) {
      setSession(res.data);
      toast.success(`Bienvenido, ${res.data.nombre}`);
      router.replace('/');
    } else {
      toast.error(res.message);
    }
  };

  const fill = (role: 'admin' | 'vendedor') => {
    const map = {
      admin: ['admin@arktech.com', 'admin123'],
      vendedor: ['vendedor@arktech.com', 'vendedor123'],
    } as const;
    setEmail(map[role][0]);
    setPassword(map[role][1]);
  };

  const field =
    'w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 pl-9 pr-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-600';

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 dark:bg-zinc-900 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            ArkTech<span className="text-teal-600">.</span>
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Inicia sesión para continuar</p>
        </div>

        <form onSubmit={onSubmit} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Correo</label>
            <div className="relative">
              <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className={field} placeholder="tu@correo.com" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Contraseña</label>
            <div className="relative">
              <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                className={field} placeholder="••••••••" />
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full px-3.5 py-2 rounded-md bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 disabled:opacity-60 transition-colors">
            {loading ? 'Ingresando...' : 'Iniciar sesión'}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-zinc-500 dark:text-zinc-400 space-y-2">
          <p>Usuarios de demostración:</p>
          <div className="flex justify-center gap-2">
            <button type="button" onClick={() => fill('admin')}
              className="px-2.5 py-1 rounded border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800">
              Admin
            </button>
            <button type="button" onClick={() => fill('vendedor')}
              className="px-2.5 py-1 rounded border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800">
              Vendedor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}