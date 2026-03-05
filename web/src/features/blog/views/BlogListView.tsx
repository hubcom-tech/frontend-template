'use client';

import { blogHooks } from '../hooks/useBlog';
import { BlogCard } from '../components/BlogCard';
import { Blog } from '../types';
import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function BlogListView() {
  const t = useTranslations();
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = blogHooks.useGetBlogsInfinite({
    PageSize: 9,
  });

  const blogs = data?.pages.flatMap((page) => page.data.items) || [];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Our Blog</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Insights, updates, and stories from our team. Stay informed about the latest trends and technology.
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="aspect-video rounded-xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog: Blog, index: number) => (
              <BlogCard key={blog.customId || index} blog={blog} />
            ))}
          </div>

          {hasNextPage && (
            <div className="mt-12 flex justify-center">
              <button
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
                className="inline-flex items-center justify-center rounded-lg border border-input bg-background px-8 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
              >
                {isFetchingNextPage ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Loading...
                  </>
                ) : (
                  'Load More Articles'
                )}
              </button>
            </div>
          )}

          {!isLoading && blogs.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">No blog posts found.</div>
          )}
        </>
      )}
    </div>
  );
}
