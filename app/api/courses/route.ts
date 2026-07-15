import { NextResponse } from 'next/server';
import { getCoursesData } from '@/lib/courses';

export async function GET(request: Request) {
  try {
    // Get search query from URL
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    let courses = await getCoursesData();

    // Filter courses if a search query is provided
    if (query) {
      const lowerQuery = query.toLowerCase();
      courses = courses.filter((course) =>
        course.title.toLowerCase().includes(lowerQuery)
      );
    }

    // Simulate network delay for loading states removed for smoothness
    // await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json(courses);
  } catch (error) {
    console.error('Error fetching courses:', error);
    return NextResponse.json(
      { error: 'Failed to fetch courses' },
      { status: 500 }
    );
  }
}
