'use client';
import { create } from 'zustand';
import { Session, UserRole } from '@/types/product';
import { authService } from '@/services/authService';

interface RoleState {
  session: Session | null;
  role: UserRole | null;
  setSession: (s: Session | null) => void;
  sync: () => void;
}

export const useRoleStore = create<RoleState>()((set) => ({
  session: null,
  role: null,
  setSession: (s) => set({ session: s, role: s?.rol ?? null }),
  sync: () => {
    const s = authService.getSession();
    set({ session: s, role: s?.rol ?? null });
  },
}));