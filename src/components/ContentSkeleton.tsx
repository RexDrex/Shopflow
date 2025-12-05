export function ContentSkeleton() {
  return (
    <div className="container mx-auto px-4 py-6 animate-pulse">
      {/* Hero Skeleton */}
      <div className="h-64 bg-muted rounded-2xl mb-8" />

      {/* Categories Skeleton */}
      <div className="flex gap-3 mb-8 overflow-hidden">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-10 w-24 bg-muted rounded-full flex-shrink-0" />
        ))}
      </div>

      {/* Section Title */}
      <div className="h-6 w-40 bg-muted rounded mb-4" />

      {/* Product Grid Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="space-y-3">
            <div className="aspect-square bg-muted rounded-xl" />
            <div className="h-4 bg-muted rounded w-3/4" />
            <div className="h-4 bg-muted rounded w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}
