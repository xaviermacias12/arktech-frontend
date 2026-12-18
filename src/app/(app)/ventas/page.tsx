'use client';
import { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2, ShoppingCart, PackageOpen } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import { saleService } from '@/services/saleService';
import { useRoleStore } from '@/store/useRoleStore';
import { toast } from 'sonner';
import { Sale, SaleInputItem } from '@/types/product';

const currency = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

export default function VentasPage() {
  const { products, loading, refresh } = useProducts();
  const session = useRoleStore((s) => s.session);
  const [sales, setSales] = useState<Sale[]>([]);
  const [loadingSales, setLoadingSales] = useState(true);
  const [items, setItems] = useState<SaleInputItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const activeProducts = useMemo(
    () => products.filter((p) => p.estado === 'activo' && p.stock > 0),
    [products]
  );

  const loadSales = async () => {
    setLoadingSales(true);
    const res = await saleService.list();
    setSales(res.data ?? []);
    setLoadingSales(false);
  };

  useEffect(() => { loadSales(); }, []);

  const addItem = () => {
    const first = activeProducts.find((p) => !items.some((i) => i.productoId === p.id));
    if (!first) {
      toast.info('No hay más productos disponibles para agregar');
      return;
    }
    setItems((prev) => [...prev, { productoId: first.id, cantidad: 1 }]);
  };

  const updateItem = (idx: number, patch: Partial<SaleInputItem>) => {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, ...patch } : it)));
  };

  const removeItem = (idx: number) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const total = useMemo(() => {
    return items.reduce((sum, it) => {
      const p = products.find((x) => x.id === it.productoId);
      return sum + (p ? p.precioVenta * it.cantidad : 0);
    }, 0);
  }, [items, products]);

  const submit = async () => {
    if (!session) return;
    setSaving(true);
    const res = await saleService.create({ items }, session);
    setSaving(false);
    if (res.status === 201) {
      toast.success('Venta registrada');
      setItems([]);
      await Promise.all([refresh(), loadSales()]);
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Ventas</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Registra una venta y consulta el historial
        </p>
      </div>

      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Nueva venta</h2>
          <button onClick={addItem} disabled={activeProducts.length === 0}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 disabled:opacity-40">
            <Plus size={14} /> Agregar producto
          </button>
        </div>

        {items.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Aún no hay productos en la venta.</p>
        ) : (
          <div className="space-y-2">
            {items.map((it, idx) => {
              const p = products.find((x) => x.id === it.productoId);
              const max = p?.stock ?? 0;
              return (
                <div key={idx} className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
                  <select
                    value={it.productoId}
                    onChange={(e) => updateItem(idx, { productoId: e.target.value })}
                    className="flex-1 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm"
                  >
                    {activeProducts.map((pr) => (
                      <option key={pr.id} value={pr.id}>
                        {pr.nombre} — {currency(pr.precioVenta)} (stock {pr.stock})
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={1}
                    max={max}
                    value={it.cantidad}
                    onChange={(e) => updateItem(idx, { cantidad: Math.max(1, Math.min(max, Number(e.target.value))) })}
                    className="w-24 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm"
                  />
                  <div className="w-32 text-right text-sm tabular-nums text-zinc-900 dark:text-zinc-100">
                    {p ? currency(p.precioVenta * it.cantidad) : '—'}
                  </div>
                  <button onClick={() => removeItem(idx)}
                    className="p-2 rounded-md text-zinc-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400">
                    <Trash2 size={15} />
                  </button>
                </div>
              );
            })}
            <div className="flex justify-end pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mr-2">Total:</p>
              <p className="text-sm font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{currency(total)}</p>
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <button onClick={submit} disabled={saving || items.length === 0 || !session}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 disabled:opacity-40 transition-colors">
            <ShoppingCart size={16} /> {saving ? 'Registrando...' : 'Registrar venta'}
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Historial de ventas</h2>
        </div>
        {loadingSales || loading ? (
          <div className="p-5 space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-12 rounded bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
            ))}
          </div>
        ) : sales.length === 0 ? (
          <div className="p-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
            <PackageOpen size={32} className="mx-auto text-zinc-400 mb-2" />
            Aún no hay ventas registradas
          </div>
        ) : (
          <ul className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
            {sales.map((s) => (
              <li key={s.id} className="px-5 py-3">
                <button onClick={() => setExpanded(expanded === s.id ? null : s.id)}
                  className="w-full flex items-center justify-between text-left">
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {new Date(s.fecha).toLocaleString('es-CO')}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {s.usuario} · {s.rol} · {s.items.length} ítem{s.items.length !== 1 && 's'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{currency(s.total)}</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Utilidad {currency(s.utilidad)}</p>
                  </div>
                </button>
                {expanded === s.id && (
                  <div className="mt-3 border-t border-zinc-100 dark:border-zinc-800 pt-3 space-y-1">
                    {s.items.map((it, i) => (
                      <div key={i} className="flex justify-between text-xs text-zinc-600 dark:text-zinc-400">
                        <span>{it.nombre} × {it.cantidad}</span>
                        <span className="tabular-nums">{currency(it.subtotal)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}