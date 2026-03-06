'use client';

import Image from 'next/image';
import { ArrowLeft, Calendar, User, Edit } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { blogHooks } from '../hooks/useBlog';
import { BlogDeleteButton } from '../components/BlogDeleteButton';

interface BlogDetailViewProps {
  id: string;
}

export function BlogDetailView({ id }: BlogDetailViewProps) {
  const { data, isLoading } = blogHooks.useGetBlog(id);
  const blog = data?.data;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-8">
          <div className="h-4 w-32 bg-muted animate-pulse rounded" />
          <div className="space-y-4">
            <div className="h-10 w-full bg-muted animate-pulse rounded" />
            <div className="h-6 w-1/2 bg-muted animate-pulse rounded" />
          </div>
          <div className="aspect-video w-full bg-muted animate-pulse rounded-2xl" />
          <div className="space-y-3">
            <div className="h-4 w-full bg-muted animate-pulse rounded" />
            <div className="h-4 w-full bg-muted animate-pulse rounded" />
            <div className="h-4 w-3/4 bg-muted animate-pulse rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl text-center">
        <h1 className="text-2xl font-bold mb-4">Blog Post Not Found</h1>
        <Link href="/blog" className="text-primary hover:underline">
          Return to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link href="/blog" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
      </Link>

      {/* <article className="space-y-8">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {blog.tags?.map((tag: string) => (
              <span
                key={tag}
                className="bg-secondary px-2.5 py-0.5 rounded-full text-sm font-medium text-secondary-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{blog.title}</h1>

          <div className="flex items-center gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{blog.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{new Date(blog.date).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border bg-muted">
          <Image src={`https://avatar.vercel.sh/${blog.title}`} alt="" fill className="object-cover" priority />
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="lead text-xl text-muted-foreground">{blog.excerpt}</p>
          <div className="mt-8 whitespace-pre-wrap">{blog.content}</div>
        </div>

        <div className="pt-8 border-t flex gap-4 justify-end">
          <Button variant="outline" asChild>
            <Link href={`/blog/edit/${blog.id}`}>
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Link>
          </Button>
          <BlogDeleteButton id={blog.id} />
        </div>
      </article> */}
    </div>
  );
}
