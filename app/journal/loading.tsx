export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-24 space-y-12 animate-pulse">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <div className="h-10 bg-surface rounded w-2/3 mx-auto" />
        <div className="h-5 bg-surface rounded w-full mx-auto" />
      </div>
      <div className="space-y-10">
        {[1, 2].map((i) => (
          <div key={i} className="grid md:grid-cols-3 gap-6">
            <div className="aspect-[3/2] bg-surface rounded" />
            <div className="md:col-span-2 space-y-3">
              <div className="h-6 bg-surface rounded w-1/3" />
              <div className="h-4 bg-surface rounded w-full" />
              <div className="h-4 bg-surface rounded w-full" />
              <div className="h-4 bg-surface rounded w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
