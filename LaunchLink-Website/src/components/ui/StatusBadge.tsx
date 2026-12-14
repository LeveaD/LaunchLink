import { ProductStatus } from '../../types';

const statusMap: Record<ProductStatus, { label: string; dot: string; text: string }> = {
  'in-development': {
    label: 'IN DEVELOPMENT',
    dot: 'bg-[#D97706]',
    text: 'text-[#B45309] dark:text-[#F59E0B]',
  },
  'future-direction': {
    label: 'FUTURE DIRECTION',
    dot: 'bg-[#2938E8]',
    text: 'text-[#2938E8]',
  },
  prototype: {
    label: 'PROTOTYPE',
    dot: 'bg-[#2938E8]',
    text: 'text-[#2938E8]',
  },
  completed: {
    label: 'COMPLETED',
    dot: 'bg-[#15803D]',
    text: 'text-[#15803D]',
  },
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  const config = statusMap[status];
  return (
    <span className="inline-flex items-center gap-2 rounded-[2px] border border-current/25 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-[0.08em] text-current/80">
      <span className={`h-1.5 w-1.5 rounded-none ${config.dot}`} aria-hidden="true" />
      {config.label}
    </span>
  );
}
