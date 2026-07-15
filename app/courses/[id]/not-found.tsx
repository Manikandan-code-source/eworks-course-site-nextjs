import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[90vh] flex flex-col items-center justify-center p-4 animate-page-transition relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-100 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      <div className="text-center max-w-md relative z-10 bg-white/80 backdrop-blur-xl border border-slate-200 p-12 rounded-[3rem] shadow-xl">
        <div className="text-[120px] font-black text-transparent bg-clip-text bg-gradient-to-b from-slate-200 to-slate-100 leading-none mb-4 select-none">
          404
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-4">Course Not Found</h2>
        <p className="text-lg text-slate-600 mb-10 font-medium">
          The course you're looking for doesn't exist or has been removed from the catalog.
        </p>
        <Link 
          href="/courses" 
          className="inline-flex items-center justify-center py-4 px-8 bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold rounded-2xl shadow-sm border border-slate-200 transition-all active:scale-95 group"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Browse All Courses
        </Link>
      </div>
    </div>
  );
}
