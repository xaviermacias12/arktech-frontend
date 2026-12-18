'use client';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useTheme } from '@/hooks/useTheme';

interface Props {
  disponibles: number;
  stockBajo: number;
  sinStock: number;
}

const COLORS = ['#0d9488', '#d97706', '#a1a1aa'];

export function StockDonut({ disponibles, stockBajo, sinStock }: Props) {
  const dark = useTheme();

  const data = [
    { name: 'Disponibles', value: disponibles },
    { name: 'Stock bajo', value: stockBajo },
    { name: 'Sin stock', value: sinStock },
  ].filter((d) => d.value > 0);

  const total = data.reduce((s, d) => s + d.value, 0);

  const tooltipBg = dark ? '#09090b' : '#ffffff';
  const tooltipBorder = dark ? '#27272a' : '#e4e4e7';
  const tooltipText = dark ? '#e4e4e7' : '#18181b';
  const legendColor = dark ? '#a1a1aa' : '#71717a';

  return (
    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5">
      <div className="mb-4">
        <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          Estado del inventario
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          Distribución de productos activos
        </p>
      </div>
      <div className="relative h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={2}
              stroke="none"
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: 8,
                border: `1px solid ${tooltipBorder}`,
                fontSize: 12,
                background: tooltipBg,
                color: tooltipText,
              }}
              itemStyle={{ color: tooltipText }}
            />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 12, color: legendColor }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none -mt-6">
          <span className="text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">{total}</span>
          <span className="text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">productos</span>
        </div>
      </div>
    </div>
  );
}