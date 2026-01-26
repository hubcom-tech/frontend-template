import { NextRequest, NextResponse } from 'next/server';
import { getBlogs, createBlog } from '@/features/blog/services/blogStore';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');

  const allBlogs = getBlogs();
  const start = (page - 1) * limit;
  const end = start + limit;
  const blogs = allBlogs.slice(start, end);

  return NextResponse.json(blogs);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // In a real app, use zod to validate body against CreateBlogSchema here
    const newBlog = createBlog(body);
    return NextResponse.json(newBlog, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
