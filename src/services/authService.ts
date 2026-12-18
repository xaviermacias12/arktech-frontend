import { ApiResponse, DemoUser, Session, UserRole } from '@/types/product';

const USERS_KEY = 'arktech_users';
const SESSION_KEY = 'arktech_session';

const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms));

async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function seedUsers(): Promise<DemoUser[]> {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(USERS_KEY);
  if (raw) {
    try { return JSON.parse(raw) as DemoUser[]; } catch { /* re-seed */ }
  }
  const seed: DemoUser[] = [
    {
      id: 'u-admin',
      nombre: 'Admin ArkTech',
      email: 'admin@arktech.com',
      passwordHash: await sha256('admin123'),
      rol: 'admin',
    },
    {
      id: 'u-vendedor',
      nombre: 'Vendedor Demo',
      email: 'vendedor@arktech.com',
      passwordHash: await sha256('vendedor123'),
      rol: 'vendedor',
    },
  ];
  localStorage.setItem(USERS_KEY, JSON.stringify(seed));
  return seed;
}

export const authService = {
  async login(email: string, password: string): Promise<ApiResponse<Session>> {
    await delay();
    const users = await seedUsers();
    const user = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!user) return { data: null, status: 401, message: 'Credenciales inválidas' };

    const hash = await sha256(password);
    if (hash !== user.passwordHash) {
      return { data: null, status: 401, message: 'Credenciales inválidas' };
    }

    const session: Session = {
      userId: user.id,
      nombre: user.nombre,
      email: user.email,
      rol: user.rol,
      loginAt: new Date().toISOString(),
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    document.cookie = 'arktech_session=1; path=/; max-age=86400; SameSite=Lax';
    return { data: session, status: 200, message: 'Inicio de sesión exitoso' };
  },

  async logout(): Promise<ApiResponse<null>> {
    await delay(100);
    if (typeof window !== 'undefined') {
      localStorage.removeItem(SESSION_KEY);
      document.cookie = 'arktech_session=; path=/; max-age=0 ; SameSite=Lax';
    }
    return { data: null, status: 200, message: 'Sesión cerrada' };
  },

  getSession(): Session | null {
    if (typeof window === 'undefined') return null;
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    try { return JSON.parse(raw) as Session; } catch { return null; }
  },

  isAuthenticated(): boolean {
    return !!authService.getSession();
  },

  hasRole(...roles: UserRole[]): boolean {
    const s = authService.getSession();
    if (!s) return false;
    return roles.includes(s.rol);
  },
};