'use client';
import { Search, ArrowUpDown } from 'lucide-react';

export type SortOption = 'nombre-asc' | 'nombre-desc' | 'precio-asc' | 'precio-desc';
export type StatusFilter = 'todos' | 'activo' | 'inactivo';

interface Props {
  search: string;
  onSearch: (v: string) => void;
  category: string;
  onCategory: (v: string) => void;
  categories: string[];
  status: StatusFilter;
  onStatus: (v: StatusFilter) => void;
  sort: SortOption;
  onSort: (v: SortOption) => void;
}

const field =
  'rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-600';

export function Filters({
  search, onSearch, category, onCategory, categories,
  status, onStatus, sort, onSort,
}: Props) {
  return (
    <div className="flex flex-col md:flex-row gap-2">
      <div className="relative flex-1">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Buscar por nombre..."
          className={`${field} w-full pl-9 pr-3 py-2 placeholder:text-zinc-400 dark:placeholder:text-zinc-500`}
        />
      </div>

      <select value={category} onChange={(e) => onCategory(e.target.value)} className={`${field} px-3 py-2`}>
        <option value="">Todas las categorías</option>
        {categories.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>

      <select value={status} onChange={(e) => onStatus(e.target.value as StatusFilter)} className={`${field} px-3 py-2`}>
        <option value="todos">Todos los estados</option>
        <option value="activo">Activos</option>
        <option value="inactivo">Inactivos</option>
      </select>

      <div className="relative">
        <ArrowUpDown size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
        <select value={sort} onChange={(e) => onSort(e.target.value as SortOption)} className={`${field} pl-8 pr-3 py-2`}>
          <option value="nombre-asc">Nombre (A-Z)</option>
          <option value="nombre-desc">Nombre (Z-A)</option>
          <option value="precio-asc">Precio (menor)</option>
          <option value="precio-desc">Precio (mayor)</option>
        </select>
      </div>
    </div>
  );
}