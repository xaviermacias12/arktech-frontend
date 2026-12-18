'use client';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { SalePoint } from '@/types/product';
import { useTheme } from '@/hooks/useTheme';

interface Props {
  data: SalePoint[];
  mode?: 'ingresos' | 'ventas';
}

const currency = (n: number) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);

const shortDate = (iso: string) => {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('es-CO', { day: '2-digit', month: 'short' });
};

export function SalesChart({ data, mode = 'ingresos' }: Props) {
  const dark = useTheme();
  const grid = dark ? '#27272a' : '#e4e4e7';
  const axis = '#71717a';
  const tooltipBg = dark ? '#09090b' : '#ffffff';
  const tooltipBorder = dark ? '#27272a' : '#e4e4e7';
  const tooltipText = dark ? '#e4e4e7' : '#18181b';

  const isMoney = mode === 'ingresos';
  const dataKey = isMoney ? 'ingresos' : 'ventas';
  const title = isMoney ? 'Ingresos de los últimos 7 días' : 'Ventas de los últimos 7 días';
  const subtitle = isMoney ? 'Ingresos diarios' : 'Número de ventas por día';

  return (
    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5">
      <div className="mb-4">
        <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">{title}</h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{subtitle}</p>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
            <XAxis
              dataKey="fecha"
              tickFormatter={shortDate}
              tick={{ fontSize: 11, fill: axis }}
              axisLine={{ stroke: grid }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: axis }}
              axisLine={false}
              tickLine={false}
              allowDecimals={!isMoney}
              tickFormatter={(v) => isMoney ? `$${v / 1000}k` : `${v}`}
              width={50}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 8,
                border: `1px solid ${tooltipBorder}`,
                fontSize: 12,
                background: tooltipBg,
                color: tooltipText,
              }}
              labelStyle={{ color: tooltipText }}
              itemStyle={{ color: tooltipText }}
              labelFormatter={(label) => shortDate(String(label))}
              formatter={(value) => {
                const num = typeof value === 'number' ? value : Number(value ?? 0);
                return isMoney ? [currency(num), 'Ingresos'] : [`${num} venta${num !== 1 ? 's' : ''}`, 'Ventas'];
              }}
            />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke="#0d9488"
              strokeWidth={2}
              dot={{ r: 3, fill: '#0d9488', strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}