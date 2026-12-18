'use client';
import { useEffect, useState } from 'react';
import {
  Package, CheckCircle2, AlertTriangle, Archive, DollarSign, TrendingUp,
  ShoppingCart, Receipt, Coins,
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { CategoryChart } from '@/components/dashboard/CategoryChart';
import { SalesChart } from '@/components/dashboard/SalesChart';
import { StockDonut } from '@/components/dashboard/StockDonut';
import { LowStockList } from '@/components/dashboard/LowStockList';
import { productService } from '@/services/productService';
import { useRoleStore } from '@/store/useRoleStore';
import { DashboardStats } from '@/types/product';

const currency = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const role = useRoleStore((s) => s.role);
  const isAdmin = role === 'admin';

  useEffect(() => {
    productService.dashboard().then((res) => {
      setStats(res.data);
      setLoading(false);
    });
  }, []);

  if (loading || !stats) {
    return (
      <div className="space-y-8">
        <div className="space-y-2">
          <div className="h-6 w-32 rounded bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
          <div className="h-4 w-56 rounded bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-[104px] rounded-lg bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const sinStock = stats.totalProductos - stats.productosDisponibles;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Resumen del inventario y las ventas
        </p>
      </div>

      {/* Cards operativas */}
      <div className={`grid gap-4 sm:grid-cols-2 ${isAdmin ? 'lg:grid-cols-3 xl:grid-cols-6' : 'lg:grid-cols-5'}`}>
        <StatCard label="Productos activos" value={stats.totalProductos} icon={Package} />
        <StatCard label="Disponibles" value={stats.productosDisponibles} icon={CheckCircle2} />
        <StatCard label="Stock bajo" value={stats.productosStockBajo} icon={AlertTriangle} />
        <StatCard label="Inactivos" value={stats.productosInactivos} icon={Archive} />
        {isAdmin ? (
          <>
            <StatCard label="Valor inventario" value={currency(stats.valorInventario)} icon={DollarSign} />
            <StatCard label="Utilidad potencial" value={currency(stats.utilidadBrutaPotencial)} icon={TrendingUp} />
          </>
        ) : (
          <StatCard label="Ventas realizadas" value={stats.ventasRealizadas} icon={ShoppingCart} />
        )}
      </div>

      {/* Cards de dinero: solo admin */}
      {isAdmin && (
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Ventas realizadas" value={stats.ventasRealizadas} icon={ShoppingCart} />
          <StatCard label="Ingresos totales" value={currency(stats.ingresosTotales)} icon={Receipt} />
          <StatCard label="Utilidad bruta" value={currency(stats.utilidadBruta)} icon={Coins} />
        </div>
      )}

      {/* Gráficos */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesChart data={stats.ventasPorDia} mode={isAdmin ? 'ingresos' : 'ventas'} />
        </div>
        <StockDonut
          disponibles={stats.productosDisponibles}
          stockBajo={stats.productosStockBajo}
          sinStock={sinStock}
        />
      </div>

      {/* Lista y categorías */}
      <div className={`grid gap-4 ${isAdmin ? 'lg:grid-cols-2' : 'lg:grid-cols-1'}`}>
        <LowStockList items={stats.stockBajo} />
        {isAdmin && <CategoryChart data={stats.porCategoria} />}
      </div>
    </div>
  );
}