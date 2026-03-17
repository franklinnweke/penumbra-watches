export default function Loading() {
  return (
    <div className="py-16 space-y-24 animate-pulse">
      <div className="max-w-5xl mx-auto px-4">
        <div className="w-full aspect-[4/5] bg-surface rounded" />
      </div>
      <div className="max-w-3xl mx-auto px-4 space-y-12 text-center">
        <div className="space-y-4">
          <div className="h-14 bg-surface rounded w-3/4 mx-auto" />
          <div className="h-5 bg-surface rounded w-1/2 mx-auto" />
          <div className="h-6 bg-surface rounded w-2/3 mx-auto mt-6" />
        </div>
        <div className="space-y-4">
          <div className="h-4 bg-surface rounded w-full" />
          <div className="h-4 bg-surface rounded w-full" />
          <div className="h-4 bg-surface rounded w-3/4" />
        </div>
      </div>
    </div>
  );
}
