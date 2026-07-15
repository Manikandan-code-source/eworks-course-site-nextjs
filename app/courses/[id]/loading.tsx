export default function Loading() {
  return (
    <div className="min-h-screen">
      {/* Header Section Skeleton */}
      <div className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="max-w-5xl mx-auto relative z-10 animate-pulse">
          {/* Back link */}
          <div className="w-32 h-6 bg-slate-200 rounded mb-10"></div>
          
          {/* Category tag */}
          <div className="w-24 h-8 bg-slate-200 rounded-full mb-6"></div>
          
          {/* Title */}
          <div className="w-3/4 h-16 bg-slate-200 rounded-xl mb-8"></div>
          <div className="w-1/2 h-16 bg-slate-200 rounded-xl mb-8"></div>
          
          {/* Description */}
          <div className="w-full h-6 bg-slate-200 rounded mb-3"></div>
          <div className="w-4/5 h-6 bg-slate-200 rounded mb-12"></div>
          
          {/* Meta bar */}
          <div className="w-full max-w-2xl h-24 bg-slate-200 rounded-3xl"></div>
        </div>
      </div>

      {/* Content Section Skeleton */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-32 relative z-20">
        <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-xl border border-slate-200 overflow-hidden flex flex-col md:flex-row animate-pulse">
          <div className="md:w-[55%] relative aspect-video md:aspect-auto bg-slate-200"></div>
          
          <div className="md:w-[45%] p-10 md:p-12 flex flex-col justify-center">
            <div className="w-24 h-6 bg-slate-200 rounded-full mb-4"></div>
            <div className="w-48 h-16 bg-slate-200 rounded-lg mb-10"></div>
            
            <div className="w-full h-16 bg-slate-200 rounded-2xl mb-6"></div>
            <div className="w-3/4 mx-auto h-4 bg-slate-200 rounded"></div>
          </div>
        </div>

        {/* Syllabus Section Skeleton */}
        <div className="mt-24 animate-pulse">
          <div className="flex items-center mb-10">
            <div className="w-64 h-10 bg-slate-200 rounded-lg"></div>
            <div className="ml-6 h-px bg-slate-200 flex-grow"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-start p-6 rounded-3xl bg-slate-50 border border-slate-200">
                <div className="flex-shrink-0 mt-0.5 w-10 h-10 rounded-full bg-slate-200 mr-5"></div>
                <div className="w-full h-6 bg-slate-200 rounded mt-2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
