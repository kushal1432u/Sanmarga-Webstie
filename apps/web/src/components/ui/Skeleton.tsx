import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular' | 'card';
}

export function Skeleton({ className, variant = 'rectangular' }: SkeletonProps) {
  const baseClass = 'skeleton-loading bg-slate-800/50';

  const variants = {
    text: 'h-4 w-full rounded',
    circular: 'h-10 w-10 rounded-full',
    rectangular: 'h-20 w-full rounded-xl',
    card: 'h-40 w-full rounded-xl',
  };

  return <div className={cn(baseClass, variants[variant], className)} />;
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-4 w-72" variant="text" />
        </div>
        <Skeleton className="h-8 w-20 rounded-full" />
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="neo-card p-5">
            <div className="flex items-start justify-between mb-3">
              <Skeleton className="h-10 w-10 rounded-xl" />
              <Skeleton className="h-4 w-12" variant="text" />
            </div>
            <Skeleton className="h-7 w-20 mb-1" variant="text" />
            <Skeleton className="h-3 w-24" variant="text" />
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Skeleton className="h-80 lg:col-span-2" variant="card" />
        <Skeleton className="h-80" variant="card" />
      </div>

      {/* Bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Skeleton className="h-64" variant="card" />
        <Skeleton className="h-64" variant="card" />
        <Skeleton className="h-64" variant="card" />
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div className="animate-pulse">
      <div className="flex gap-4 mb-4">
        {[...Array(cols)].map((_, i) => (
          <Skeleton key={i} className="h-4 flex-1" variant="text" />
        ))}
      </div>
      {[...Array(rows)].map((_, r) => (
        <div key={r} className="flex gap-4 py-3 border-b border-slate-800/30">
          {[...Array(cols)].map((_, c) => (
            <Skeleton key={c} className="h-4 flex-1" variant="text" />
          ))}
        </div>
      ))}
    </div>
  );
}

export default Skeleton;
