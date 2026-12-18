'use client';
import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Product, ProductInput, ProductStatus } from '@/types/product';

interface Props {
  open: boolean;
  product: Product | null;
  onClose: () => void;
  onSubmit: (input: ProductInput) => Promise<boolean>;
}

const empty: ProductInput = {
  nombre: '', sku: '', categoria: '',
  precioCompra: 0, precioVenta: 0, stock: 0, stockMinimo: 0,
  estado: 'activo',
};

export function ProductForm({ open, product, onClose, onSubmit }: Props) {
  const [form, setForm] = useState<ProductInput>(empty);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (product) {
      setForm({
        nombre: product.nombre, sku: product.sku, categoria: product.categoria,
        precioCompra: product.precioCompra, precioVenta: product.precioVenta,
        stock: product.stock, stockMinimo: product.stockMinimo,
        estado: product.estado,
      });
    } else {
      setForm(empty);
    }
  }, [product, open]);

  if (!open) return null;

  const set = <K extends keyof ProductInput>(k: K, v: ProductInput[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const ok = await onSubmit(form);
    setSaving(false);
    if (ok) onClose();
  };

  const inputCls =
    'w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-600';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-lg rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-lg" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {product ? 'Editar producto' : 'Nuevo producto'}
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-md text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Nombre *</label>
              <input required value={form.nombre} onChange={(e) => set('nombre', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">SKU *</label>
              <input required value={form.sku} onChange={(e) => set('sku', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Categoría *</label>
              <input required value={form.categoria} onChange={(e) => set('categoria', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Precio compra</label>
              <input type="number" min={0} step="0.01" required value={form.precioCompra}
                onChange={(e) => set('precioCompra', Number(e.target.value))} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Precio venta</label>
              <input type="number" min={0} step="0.01" required value={form.precioVenta}
                onChange={(e) => set('precioVenta', Number(e.target.value))} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Stock</label>
              <input type="number" min={0} required value={form.stock}
                onChange={(e) => set('stock', Number(e.target.value))} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Stock mínimo</label>
              <input type="number" min={0} required value={form.stockMinimo}
                onChange={(e) => set('stockMinimo', Number(e.target.value))} className={inputCls} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Estado</label>
              <select
                value={form.estado ?? 'activo'}
                onChange={(e) => set('estado', e.target.value as ProductStatus)}
                className={inputCls}
              >
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
            <button type="button" onClick={onClose}
              className="px-3.5 py-2 rounded-md text-sm border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
              Cancelar
            </button>
            <button type="submit" disabled={saving}
              className="px-3.5 py-2 rounded-md text-sm bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 disabled:opacity-60 transition-colors">
              {saving ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}