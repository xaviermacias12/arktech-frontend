'use client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { CategoryStat } from '@/types/product';
import { useTheme } from '@/hooks/useTheme';

interface Props {
  data: CategoryStat[];
}

const currency = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

export function CategoryChart({ data }: Props) {
  const dark = useTheme();

  const grid = dark ? '#27272a' : '#e4e4e7';
  const axis = '#71717a';
  const tooltipBg = dark ? '#09090b' : '#ffffff';
  const tooltipBorder = dark ? '#27272a' : '#e4e4e7';
  const tooltipText = dark ? '#e4e4e7' : '#18181b';

  return (
    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5">
      <div className="mb-4">
        <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Valor de inventario por categoría
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          Costo total del stock agrupado por categoría
        </p>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
            <XAxis
              dataKey="categoria"
              tick={{ fontSize: 11, fill: axis }}
              axisLine={{ stroke: grid }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: axis }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${v / 1000}k`}
              width={50}
            />
            <Tooltip
              cursor={{ fill: dark ? 'rgba(20, 184, 166, 0.12)' : 'rgba(20, 184, 166, 0.08)' }}
              contentStyle={{
                borderRadius: 8,
                border: `1px solid ${tooltipBorder}`,
                fontSize: 12,
                background: tooltipBg,
                color: tooltipText,
              }}
              labelStyle={{ color: tooltipText }}
              itemStyle={{ color: tooltipText }}
              formatter={(value) => {
                const num = typeof value === 'number' ? value : Number(value ?? 0);
                return [currency(num), 'Valor'];
              }}
            />
            <Bar dataKey="valor" fill="#0d9488" radius={[4, 4, 0, 0]} maxBarSize={48} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}