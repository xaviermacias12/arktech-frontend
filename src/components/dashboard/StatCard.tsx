import { LucideIcon } from 'lucide-react';

interface Props {
  label: string;
  value: string | number;
  icon: LucideIcon;
}

export function StatCard({ label, value, icon: Icon }: Props) {
  return (
    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{label}</p>
        <Icon size={15} strokeWidth={1.75} className="text-zinc-400 dark:text-zinc-500" />
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100">
        {value}
      </p>
    </div>
  );
}