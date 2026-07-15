export default function Loading() {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Skeleton */}
        <div className="text-center mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] -z-10"></div>
          <div className="h-16 w-3/4 max-w-lg mx-auto bg-slate-200 animate-pulse rounded-2xl mb-6 border border-slate-300"></div>
          <div className="h-6 w-1/2 max-w-md mx-auto bg-slate-200 animate-pulse rounded-lg border border-slate-300"></div>
        </div>

        {/* SearchBox Skeleton */}
        <div className="max-w-2xl mx-auto mb-16">
          <div className="h-16 w-full bg-slate-200 animate-pulse rounded-full border border-slate-300"></div>
        </div>

        {/* Grid Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="block h-[360px] overflow-hidden rounded-3xl bg-slate-50 border border-slate-200 shadow-md animate-pulse flex flex-col">
              <div className="w-full aspect-video bg-slate-200"></div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="h-6 bg-slate-200 rounded-lg mb-4 w-3/4"></div>
                <div className="h-4 bg-slate-200 rounded mb-2 w-full"></div>
                <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                <div className="mt-auto pt-5 flex justify-between items-center border-t border-slate-200">
                  <div className="h-5 w-16 bg-slate-200 rounded-md"></div>
                  <div className="h-8 w-20 bg-slate-200 rounded-lg"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
