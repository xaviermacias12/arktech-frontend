'use client';
import { Moon, Sun, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useRoleStore } from '@/store/useRoleStore';
import { authService } from '@/services/authService';
import { toast } from 'sonner';

export function Header() {
  const [dark, setDark] = useState(false);
  const router = useRouter();
  const { session, sync } = useRoleStore();

  useEffect(() => {
    sync();
    const isDark = localStorage.getItem('theme') === 'dark';
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, [sync]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  const logout = async () => {
    await authService.logout();
    useRoleStore.getState().setSession(null);
    toast.success('Sesión cerrada');
    router.replace('/login');
    router.refresh();
  };

  return (
    <header className="h-16 flex items-center justify-end gap-2 px-6 md:px-10 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <span className="md:hidden mr-auto text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
        ArkTech<span className="text-teal-600">.</span>
      </span>
      {session && (
        <div className="text-right leading-tight mr-1">
          <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100">{session.nombre}</p>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 capitalize">{session.rol}</p>
        </div>
      )}
      <button
        onClick={toggleTheme}
        aria-label="Cambiar tema"
        className="p-2 rounded-md text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
      >
        {dark ? <Sun size={16} strokeWidth={1.75} /> : <Moon size={16} strokeWidth={1.75} />}
      </button>
      <button
        onClick={logout}
        aria-label="Cerrar sesión"
        className="p-2 rounded-md text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
      >
        <LogOut size={16} strokeWidth={1.75} />
      </button>
    </header>
  );
}