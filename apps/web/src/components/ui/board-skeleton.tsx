import { Skeleton } from './skeleton';

export function BoardSkeleton() {
  const itemKeys = ['item-1', 'item-2', 'item-3', 'item-4'];

  return (
    <div className="space-y-6 p-6">
      {/* Header skeleton */}
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-48" />
      </div>

      {/* Board content skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-4">
          <Skeleton className="h-6 w-32" />
          <div className="space-y-3">
            {itemKeys.map((key) => (
              <Skeleton className="h-20 w-full" key={`left-${key}`} />
            ))}
          </div>
        </div>

        {/* Center column */}
        <div className="space-y-4">
          <Skeleton className="h-6 w-32" />
          <div className="space-y-3">
            {itemKeys.map((key) => (
              <Skeleton className="h-20 w-full" key={`center-${key}`} />
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          <Skeleton className="h-6 w-32" />
          <div className="space-y-3">
            {itemKeys.map((key) => (
              <Skeleton className="h-20 w-full" key={`right-${key}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
