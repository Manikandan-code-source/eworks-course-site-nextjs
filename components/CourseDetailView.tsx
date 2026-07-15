import Image from 'next/image';
import Link from 'next/link';
import { Course } from '@/types/course';

export default function CourseDetailView({ course }: { course: Course }) {
  return (
    <div className="min-h-screen animate-page-transition">
      {/* Header Section */}
      <div className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6 lg:px-8 border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="mb-10">
            <Link href="/courses" className="inline-flex items-center text-gray-400 hover:text-white transition-colors group">
              <div className="bg-white/5 p-2 rounded-full mr-3 border border-white/10 group-hover:bg-white/10 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
              </div>
              <span className="font-medium tracking-wide text-sm uppercase">Back to Catalog</span>
            </Link>
          </div>
          
          <div className="inline-block px-4 py-1.5 bg-blue-500/10 text-blue-400 rounded-full text-sm font-bold mb-6 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)] uppercase tracking-widest">
            {course.category}
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-8 drop-shadow-lg">
            {course.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mb-12 leading-relaxed font-light">
            {course.description}
          </p>
          
          <div className="flex flex-wrap items-center gap-8 text-sm bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl inline-flex shadow-2xl">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white font-black text-xl mr-4 shadow-[0_0_15px_rgba(59,130,246,0.5)] border border-white/20">
                {course.mentor.charAt(0)}
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider mb-0.5 font-semibold">Instructor</p>
                <p className="font-bold text-white text-base">{course.mentor}</p>
              </div>
            </div>
            
            <div className="w-px h-10 bg-white/10 hidden sm:block"></div>
            
            <div className="flex items-center">
              <div className="text-amber-400 mr-3 drop-shadow-[0_0_10px_rgba(251,191,36,0.6)]">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                  <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.006z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <div className="flex items-baseline">
                  <span className="font-black text-white text-xl mr-1">{course.rating}</span>
                  <span className="text-gray-400 font-medium text-sm">/ 5.0</span>
                </div>
                <p className="text-gray-500 text-xs uppercase tracking-wider font-semibold mt-0.5">Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-32 relative z-20">
        <div className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white/10 overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-[55%] relative aspect-video md:aspect-auto">
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60 md:opacity-20 md:bg-gradient-to-r md:from-transparent md:to-[#050505]/40"></div>
          </div>
          
          <div className="md:w-[45%] p-10 md:p-12 flex flex-col justify-center bg-white/[0.02]">
            <div className="mb-10">
              <div className="inline-block px-3 py-1 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-widest rounded-full border border-green-500/20 mb-4">
                Special Offer
              </div>
              <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400">
                ${(course.price / 100).toFixed(2)}
              </div>
            </div>
            
            <button className="w-full py-5 px-8 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xl font-black rounded-2xl shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all active:scale-[0.98] mb-6 hover:shadow-[0_0_40px_rgba(59,130,246,0.6)]">
              Enroll Now
            </button>
            <p className="text-center text-sm font-medium text-gray-400 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-2 text-green-400">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              30-day money-back guarantee
            </p>
          </div>
        </div>

        {/* Syllabus Section */}
        <div className="mt-24">
          <div className="flex items-center mb-10">
            <h2 className="text-4xl font-black text-white">Course Syllabus</h2>
            <div className="ml-6 h-px bg-white/10 flex-grow"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {course.syllabus.map((item, index) => (
              <div key={index} className="flex items-start p-6 rounded-3xl bg-white/[0.03] border border-white/5 transition-all hover:border-blue-500/30 hover:bg-white/[0.05] group">
                <div className="flex-shrink-0 mt-0.5 w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-black text-lg mr-5 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all">
                  {index + 1}
                </div>
                <span className="text-gray-300 font-medium text-lg leading-relaxed pt-1.5">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
