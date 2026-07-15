import Image from 'next/image';
import Link from 'next/link';
import { Course } from '@/types/course';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.id}`} className="group flex flex-col h-full overflow-hidden rounded-3xl bg-white/60 backdrop-blur-md border border-slate-200 transition-all hover:bg-white/90 hover:border-blue-300 hover:-translate-y-2 duration-500 shadow-xl hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.2)] relative">
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/0 via-purple-500/0 to-blue-500/0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
      
      <div className="relative aspect-video w-full flex-shrink-0 overflow-hidden bg-slate-100">
        <Image
          src={course.thumbnail}
          alt={course.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-80"></div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-blue-600 border border-blue-200 shadow-[0_0_15px_rgba(59,130,246,0.1)] uppercase tracking-wider">
          {course.category}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow relative z-10">
        <h3 className="text-xl font-bold text-slate-900 line-clamp-2 mb-3 group-hover:text-blue-600 transition-colors duration-300 drop-shadow-sm">
          {course.title}
        </h3>
        
        <div className="mt-auto pt-5 flex items-center justify-between border-t border-slate-200">
          <div className="flex items-center text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 mr-1.5">
              <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.006z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-bold text-slate-700">{course.rating}</span>
          </div>
          <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600">
            ${(course.price / 100).toFixed(2)}
          </span>
        </div>
      </div>
    </Link>
  );
}
