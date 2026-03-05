'use client';

import { Blog } from '../types';
import Image from 'next/image';
import Link from 'next/link';

interface BlogCardProps {
  blog: Blog;
}

export function BlogCard({ blog }: BlogCardProps) {
  return (
    <Link href={`/blog/${blog.id}`} className="group block">
      <div className="rounded-xl border bg-card text-card-foreground shadow transition-all hover:shadow-lg h-full flex flex-col">
        <div className="aspect-video relative overflow-hidden rounded-t-xl bg-muted">
          <Image
            src={`https://avatar.vercel.sh/${blog.title}`}
            alt=""
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
        </div>
        <div className="p-4 flex flex-col flex-1">
          {/* <div className="mb-2">
            <h3 className="font-semibold text-lg leading-tight tracking-tight mb-2 line-clamp-2">{blog.title}</h3>
            <div className="flex flex-wrap gap-2 mb-2">
              {blog.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="text-xs font-medium px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{blog.excerpt}</p>
          </div>
          <div className="mt-auto flex items-center justify-between text-xs text-muted-foreground">
            <span>{blog.author}</span>
            <span>{new Date(blog.date).toLocaleDateString()}</span>
          </div> */}
        </div>
      </div>
    </Link>
  );
}
