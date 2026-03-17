export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-24 space-y-16 animate-pulse">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <div className="h-12 bg-surface rounded w-3/4 mx-auto" />
        <div className="h-5 bg-surface rounded w-full mx-auto" />
        <div className="h-5 bg-surface rounded w-2/3 mx-auto" />
      </div>
      <div className="grid gap-16 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-4">
            <div className="aspect-[4/5] bg-surface rounded" />
            <div className="h-8 bg-surface rounded w-3/4" />
            <div className="h-4 bg-surface rounded w-full" />
            <div className="h-4 bg-surface rounded w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}
