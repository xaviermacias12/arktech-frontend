'use client';
import { useMemo, useState } from 'react';
import { Plus, PackageOpen } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import { useRoleStore } from '@/store/useRoleStore';
import { Filters, SortOption, StatusFilter } from '@/components/products/Filters';
import { ProductTable } from '@/components/products/ProductTable';
import { ProductForm } from '@/components/products/ProductForm';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Product, ProductInput } from '@/types/product';

const PAGE_SIZE = 8;

export default function ProductosPage() {
  const { products, loading, create, update, remove } = useProducts();
  const role = useRoleStore((s) => s.role);
  const canEdit = role === 'admin';

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState<StatusFilter>('todos');
  const [sort, setSort] = useState<SortOption>('nombre-asc');
  const [page, setPage] = useState(1);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [toDelete, setToDelete] = useState<Product | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.categoria))).sort(),
    [products]
  );

  const filtered = useMemo(() => {
    let list = products;
    if (status !== 'todos') list = list.filter((p) => p.estado === status);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.nombre.toLowerCase().includes(q));
    }
    if (category) list = list.filter((p) => p.categoria === category);

    list = [...list].sort((a, b) => {
      switch (sort) {
        case 'nombre-asc': return a.nombre.localeCompare(b.nombre);
        case 'nombre-desc': return b.nombre.localeCompare(a.nombre);
        case 'precio-asc': return a.precioVenta - b.precioVenta;
        case 'precio-desc': return b.precioVenta - a.precioVenta;
      }
    });
    return list;
  }, [products, search, category, status, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const paginated = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const openCreate = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (p: Product) => { setEditing(p); setFormOpen(true); };

  const handleSubmit = async (input: ProductInput) => {
    return editing ? update(editing.id, input) : create(input);
  };

  const confirmDelete = async () => {
    if (toDelete) await remove(toDelete.id);
    setToDelete(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Productos</h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {filtered.length} producto{filtered.length !== 1 && 's'} encontrado{filtered.length !== 1 && 's'}
          </p>
        </div>
        {canEdit && (
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 transition-colors"
          >
            <Plus size={16} strokeWidth={2} /> Nuevo producto
          </button>
        )}
      </div>

      <Filters
        search={search} onSearch={(v) => { setSearch(v); setPage(1); }}
        category={category} onCategory={(v) => { setCategory(v); setPage(1); }}
        categories={categories}
        status={status} onStatus={(v) => { setStatus(v); setPage(1); }}
        sort={sort} onSort={setSort}
      />

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-14 rounded-lg bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 p-14 text-center">
          <PackageOpen size={36} strokeWidth={1.5} className="mx-auto text-zinc-400" />
          <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">No hay productos</p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {search || category || status !== 'todos' ? 'Prueba con otros filtros' : 'Agrega tu primer producto'}
          </p>
        </div>
      ) : (
        <>
          <ProductTable
            products={paginated}
            canEdit={canEdit}
            onEdit={openEdit}
            onDelete={(p) => setToDelete(p)}
          />

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                disabled={current === 1}
                onClick={() => setPage(current - 1)}
                className="px-3 py-1.5 rounded-md text-sm border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 disabled:opacity-40 disabled:hover:bg-transparent"
              >
                Anterior
              </button>
              <span className="text-sm tabular-nums text-zinc-500 dark:text-zinc-400">
                {current} / {totalPages}
              </span>
              <button
                disabled={current === totalPages}
                onClick={() => setPage(current + 1)}
                className="px-3 py-1.5 rounded-md text-sm border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 disabled:opacity-40 disabled:hover:bg-transparent"
              >
                Siguiente
              </button>
            </div>
          )}
        </>
      )}

      <ProductForm
        open={formOpen}
        product={editing}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={!!toDelete}
        title="Desactivar producto"
        message={`¿Desactivar "${toDelete?.nombre}"? Dejará de contar en el inventario activo, pero seguirá en el catálogo como inactivo.`}
        confirmLabel="Desactivar"
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}