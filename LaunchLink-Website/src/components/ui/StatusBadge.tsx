import { ProductStatus } from '../../types';

const statusMap: Record<ProductStatus, { label: string; classes: string; dot: string }> = {
  'in-development': {
    label: 'IN DEVELOPMENT',
    classes: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    dot: 'bg-amber-400',
  },
  'future-direction': {
    label: 'FUTURE DIRECTION',
    classes: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    dot: 'bg-blue-400',
  },
  prototype: {
    label: 'PROTOTYPE',
    classes: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
    dot: 'bg-cyan-400',
  },
  completed: {
    label: 'COMPLETED',
    classes: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    dot: 'bg-emerald-400',
  },
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  const config = statusMap[status];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-medium tracking-wider ${config.classes}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} aria-hidden="true" />
      {config.label}
    </span>
  );
}

