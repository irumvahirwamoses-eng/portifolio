import { cn } from '@/lib/utils';

export function Skeleton({ className }: { className?: string }) {
  return <span className={cn('skeleton', className)} aria-hidden="true" />;
}

export function ProjectCardSkeleton() {
  return (
    <div className="project-card project-card--skeleton" aria-hidden="true">
      <Skeleton className="skeleton--image" />
      <div className="project-card__body">
        <Skeleton className="skeleton--line skeleton--sm" />
        <Skeleton className="skeleton--line skeleton--lg" />
        <Skeleton className="skeleton--line" />
        <div className="skeleton-row">
          <Skeleton className="skeleton--pill" />
          <Skeleton className="skeleton--pill" />
          <Skeleton className="skeleton--pill" />
        </div>
      </div>
    </div>
  );
}
