'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[90vh] flex flex-col items-center justify-center p-4 animate-page-transition relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-500/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      <div className="bg-white/5 backdrop-blur-xl p-12 rounded-[3rem] shadow-2xl border border-white/10 max-w-md w-full text-center relative z-10">
        <div className="w-20 h-20 bg-red-500/10 border border-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_20px_rgba(239,68,68,0.2)]">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-3xl font-black text-white mb-4">Something went wrong!</h2>
        <p className="text-gray-400 mb-10 text-lg font-medium">We encountered an error while loading the courses. Please try again later.</p>
        <button
          onClick={() => reset()}
          className="w-full py-4 px-6 bg-red-600/90 hover:bg-red-500 text-white text-lg font-bold rounded-2xl shadow-[0_0_20px_rgba(239,68,68,0.3)] border border-red-500/50 transition-all active:scale-95"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
