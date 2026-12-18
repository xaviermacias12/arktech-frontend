import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LowStockItem } from '@/types/product';

interface Props {
  items: LowStockItem[];
}

export function LowStockList({ items }: Props) {
  return (
    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Productos con stock bajo
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Requieren reposición
          </p>
        </div>
        <Link
          href="/productos"
          className="inline-flex items-center gap-1 text-xs font-medium text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
        >
          Ver todos <ArrowRight size={13} />
        </Link>
      </div>
      {items.length === 0 ? (
        <p className="px-5 py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
          Todos los productos tienen stock suficiente.
        </p>
      ) : (
        <ul className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
          {items.slice(0, 5).map((p) => (
            <li key={p.id} className="flex items-center justify-between px-5 py-3">
              <div>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{p.nombre}</p>
                <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{p.sku}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                  {p.stock}
                </p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">mín. {p.stockMinimo}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}