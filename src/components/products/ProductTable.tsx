'use client';
import { Pencil, Trash2 } from 'lucide-react';
import { Product } from '@/types/product';

interface Props {
  products: Product[];
  canEdit: boolean;
  onEdit: (p: Product) => void;
  onDelete: (p: Product) => void;
}

const currency = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

export function ProductTable({ products, canEdit, onEdit, onDelete }: Props) {
  return (
    <>
      {/* Desktop */}
      <div className="hidden md:block overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <table className="w-full text-sm">
          <thead className="border-b border-zinc-200 dark:border-zinc-800 text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            <tr>
              <th className="text-left px-5 py-3 font-medium">Producto</th>
              <th className="text-left px-5 py-3 font-medium">SKU</th>
              <th className="text-left px-5 py-3 font-medium">Categoría</th>
              <th className="text-right px-5 py-3 font-medium">Precio</th>
              <th className="text-right px-5 py-3 font-medium">Stock</th>
              <th className="text-center px-5 py-3 font-medium">Estado</th>
              {canEdit && <th className="text-right px-5 py-3 font-medium">Acciones</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-colors">
                <td className="px-5 py-3.5 font-medium text-zinc-900 dark:text-zinc-100">{p.nombre}</td>
                <td className="px-5 py-3.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">{p.sku}</td>
                <td className="px-5 py-3.5 text-zinc-500 dark:text-zinc-400">{p.categoria}</td>
                <td className="px-5 py-3.5 text-right tabular-nums text-zinc-900 dark:text-zinc-100">
                  {currency(p.precioVenta)}
                </td>
                <td className="px-5 py-3.5 text-right tabular-nums">
                  <span className={p.stock <= p.stockMinimo ? 'text-amber-600 dark:text-amber-400 font-semibold' : 'text-zinc-900 dark:text-zinc-100'}>
                    {p.stock}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-center">
                  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${
                    p.estado === 'activo'
                      ? 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-400'
                      : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                  }`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${p.estado === 'activo' ? 'bg-teal-500' : 'bg-zinc-400'}`} />
                    {p.estado}
                  </span>
                </td>
                {canEdit && (
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex justify-end gap-0.5">
                      <button onClick={() => onEdit(p)} className="p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400 transition-colors" aria-label="Editar">
                        <Pencil size={15} strokeWidth={1.75} />
                      </button>
                      {p.estado === 'activo' && (
                        <button onClick={() => onDelete(p)} className="p-2 rounded-md hover:bg-rose-50 dark:hover:bg-rose-950/50 text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors" aria-label="Desactivar">
                          <Trash2 size={15} strokeWidth={1.75} />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Móvil */}
      <div className="md:hidden space-y-3">
        {products.map((p) => (
          <div key={p.id} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="font-medium text-zinc-900 dark:text-zinc-100">{p.nombre}</p>
                <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{p.sku} · {p.categoria}</p>
              </div>
              <span className={`shrink-0 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${
                p.estado === 'activo'
                  ? 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-400'
                  : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
              }`}>
                {p.estado}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-zinc-500 dark:text-zinc-400">Precio: <span className="font-medium text-zinc-900 dark:text-zinc-100 tabular-nums">{currency(p.precioVenta)}</span></span>
              <span className="text-zinc-500 dark:text-zinc-400">Stock: <span className={p.stock <= p.stockMinimo ? 'text-amber-600 font-semibold' : 'font-medium text-zinc-900 dark:text-zinc-100'}>{p.stock}</span></span>
            </div>
            {canEdit && (
              <div className="mt-3 flex justify-end gap-2">
                <button onClick={() => onEdit(p)} className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900">
                  <Pencil size={13} /> Editar
                </button>
                {p.estado === 'activo' && (
                  <button onClick={() => onDelete(p)} className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs border border-zinc-200 dark:border-zinc-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50">
                    <Trash2 size={13} /> Desactivar
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}