import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Course } from '@/types/course';
import CourseDetailView from '@/components/CourseDetailView';

import { getCoursesData } from '@/lib/courses';

async function getCourse(id: string): Promise<Course | undefined> {
  const courses = await getCoursesData();
  return courses.find((course) => course.id === id);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const id = (await params).id;
  const course = await getCourse(id);

  if (!course) {
    return {
      title: 'Course Not Found',
    };
  }

  return {
    title: course.title,
    description: course.description,
    openGraph: {
      title: course.title,
      description: course.description,
      images: [
        {
          url: course.thumbnail,
          width: 1200,
          height: 630,
          alt: course.title,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: course.title,
      description: course.description,
      images: [course.thumbnail],
    },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = (await params).id;
  const course = await getCourse(id);

  if (!course) {
    notFound();
  }

  // Generate structured JSON-LD schema for Google Rich Snippets
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.description,
    provider: {
      '@type': 'Organization',
      name: 'E-WORKS Learning',
      sameAs: 'https://e-works-learning.com',
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      instructor: {
        '@type': 'Person',
        name: course.mentor,
      },
    },
    offers: {
      '@type': 'Offer',
      price: (course.price / 100).toFixed(2),
      priceCurrency: 'USD',
      category: course.category,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: course.rating.toString(),
      bestRating: '5',
      reviewCount: '100', // Mock data, replace with real review count if available
    },
  };

  return (
    <>
      {/* Inject JSON-LD directly into the HTML head */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CourseDetailView course={course} />
    </>
  );
}
