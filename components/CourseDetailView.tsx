import Image from 'next/image';
import Link from 'next/link';
import { Course } from '@/types/course';

export default function CourseDetailView({ course }: { course: Course }) {
  return (
    <div className="min-h-screen animate-page-transition">
      {/* Header Section */}
      <div className="relative overflow-hidden pt-16 md:pt-20 pb-24 md:pb-32 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-100/50 to-transparent"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-purple-200/50 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-200/50 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="mb-10">
            <Link href="/courses" className="inline-flex items-center text-slate-500 hover:text-slate-900 transition-colors group">
              <div className="bg-white/80 p-2 rounded-full mr-3 border border-slate-200 group-hover:bg-white transition-colors shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
              </div>
              <span className="font-medium tracking-wide text-sm uppercase">Back to Catalog</span>
            </Link>
          </div>
          
          <div className="inline-block px-4 py-1.5 bg-blue-100/80 text-blue-700 rounded-full text-sm font-bold mb-6 border border-blue-200 shadow-[0_0_15px_rgba(59,130,246,0.1)] uppercase tracking-widest">
            {course.category}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-6 md:mb-8 drop-shadow-sm">
            {course.title}
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-slate-600 max-w-3xl mb-8 md:mb-12 leading-relaxed font-light">
            {course.description}
          </p>
          
          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-6 sm:gap-8 text-sm bg-white/80 backdrop-blur-md border border-slate-200 p-5 sm:p-6 rounded-3xl sm:inline-flex shadow-xl w-full sm:w-auto">
            <div className="flex items-center">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white font-black text-lg md:text-xl mr-4 shadow-md border border-white/60">
                {course.mentor.charAt(0)}
              </div>
              <div>
                <p className="text-slate-500 text-xs uppercase tracking-wider mb-0.5 font-semibold">Instructor</p>
                <p className="font-bold text-slate-900 text-base">{course.mentor}</p>
              </div>
            </div>
            
            <div className="w-full h-px sm:w-px sm:h-10 bg-slate-200 block"></div>
            
            <div className="flex items-center">
              <div className="text-amber-500 mr-3 drop-shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 md:w-8 md:h-8">
                  <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.006z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <div className="flex items-baseline">
                  <span className="font-black text-slate-900 text-xl mr-1">{course.rating}</span>
                  <span className="text-slate-500 font-medium text-sm">/ 5.0</span>
                </div>
                <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold mt-0.5">Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 md:-mt-16 pb-24 md:pb-32 relative z-20">
        <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] md:rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-[55%] relative aspect-video md:aspect-auto min-h-[250px]">
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-100 via-transparent to-transparent opacity-60 md:opacity-20 md:bg-gradient-to-r md:from-transparent md:to-white/60"></div>
          </div>
          
          <div className="md:w-[45%] p-6 md:p-10 lg:p-12 flex flex-col justify-center bg-slate-50/50">
            <div className="mb-8 md:mb-10">
              <div className="inline-block px-3 py-1 bg-green-100 text-green-700 text-[10px] md:text-xs font-bold uppercase tracking-widest rounded-full border border-green-200 mb-3 md:mb-4">
                Special Offer
              </div>
              <div className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-slate-900 to-slate-600">
                ${(course.price / 100).toFixed(2)}
              </div>
            </div>
            
            <button className="w-full py-4 md:py-5 px-6 md:px-8 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-lg md:text-xl font-black rounded-2xl shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all active:scale-[0.98] mb-4 md:mb-6 hover:shadow-[0_0_40px_rgba(59,130,246,0.6)]">
              Enroll Now
            </button>
            <p className="text-center text-sm font-medium text-slate-500 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-2 text-green-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              30-day money-back guarantee
            </p>
          </div>
        </div>

        {/* Syllabus Section */}
        <div className="mt-16 md:mt-24">
          <div className="flex flex-col sm:flex-row sm:items-center mb-8 md:mb-10 gap-4 sm:gap-6">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900">Course Syllabus</h2>
            <div className="h-px bg-slate-200 flex-grow w-full sm:w-auto"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {course.syllabus.map((item, index) => (
              <div key={index} className="flex items-start p-6 rounded-3xl bg-white/60 border border-slate-200 transition-all hover:border-blue-300 hover:bg-white group shadow-sm hover:shadow-md">
                <div className="flex-shrink-0 mt-0.5 w-10 h-10 rounded-full bg-blue-100 border border-blue-200 text-blue-600 flex items-center justify-center font-black text-lg mr-5 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all">
                  {index + 1}
                </div>
                <span className="text-slate-700 font-medium text-lg leading-relaxed pt-1.5">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
