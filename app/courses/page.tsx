import { Course } from '@/types/course';
import CourseCard from '@/components/CourseCard';
import SearchBox from '@/components/SearchBox';

export const metadata = {
  title: 'Courses | E-WORKS Learning',
  description: 'Browse our catalog of premium courses.',
};

import { getCoursesData } from '@/lib/courses';

async function getCourses(query?: string): Promise<Course[]> {
  let courses = await getCoursesData();
  
  if (query) {
    const lowerQuery = query.toLowerCase();
    courses = courses.filter(
      (course) =>
        course.title.toLowerCase().includes(lowerQuery) ||
        course.description.toLowerCase().includes(lowerQuery) ||
        course.category.toLowerCase().includes(lowerQuery)
    );
  }
  
  return courses;
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const query = (await searchParams).q;
  const courses = await getCourses(query);

  return (
    <div className="min-h-screen py-12 md:py-20 px-4 sm:px-6 lg:px-8 animate-page-transition">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 md:mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px] -z-10"></div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 tracking-tighter mb-4 md:mb-6 drop-shadow-sm">
            Master the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">Future</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-medium px-4 md:px-0">
            Elevate your career with our expertly crafted programming and design courses.
          </p>
        </div>

        <SearchBox />

        {courses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white/60 backdrop-blur-md rounded-3xl border border-slate-200 shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-transparent"></div>
            <div className="relative z-10">
              <svg className="mx-auto h-20 w-20 text-slate-400 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">No courses found</h3>
              <p className="text-slate-600 text-lg">We couldn't find any courses matching "{query}".</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
