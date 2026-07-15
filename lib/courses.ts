import fs from 'fs/promises';
import path from 'path';
import { Course } from '@/types/course';

export async function getCoursesData(): Promise<Course[]> {
  const filePath = path.join(process.cwd(), 'data', 'courses.json');
  const data = await fs.readFile(filePath, 'utf8');
  return JSON.parse(data);
}
