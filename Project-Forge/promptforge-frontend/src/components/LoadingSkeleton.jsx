export default function LoadingSkeleton() {
  return (
    <div className="flex flex-col gap-5 animate-pulse">
      {/* Optimized prompt skeleton */}
      <div className="card p-6 flex flex-col gap-3">
        <div className="h-3 w-28 rounded-full shimmer" />
        <div className="bg-forge-surface rounded-xl p-4 border border-forge-border flex flex-col gap-2">
          <div className="h-3 rounded-full shimmer" />
          <div className="h-3 w-4/5 rounded-full shimmer" />
          <div className="h-3 w-3/5 rounded-full shimmer" />
          <div className="h-3 w-4/5 rounded-full shimmer" />
        </div>
      </div>

      {/* Score skeleton */}
      <div className="card p-6 flex flex-col gap-4">
        <div className="h-3 w-28 rounded-full shimmer" />
        <div className="flex gap-4 items-center">
          <div className="w-20 h-20 rounded-2xl shimmer" />
          <div className="flex flex-col gap-2 flex-1">
            <div className="h-8 w-24 rounded-xl shimmer" />
            <div className="h-3 w-40 rounded-full shimmer" />
          </div>
        </div>
        <div className="h-48 rounded-xl shimmer" />
      </div>
    </div>
  );
}
