import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User, Edit } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getBlogById } from "@/services/blog/store";
import { BlogDeleteButton } from "../components/blog-delete-button";
import { Metadata } from "next";
import { blogService } from "../module/blog.service";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const res = await blogService.getBlog(id);
  const blog = res.data;
  if (!blog) {
    return {
      title: "Blog Post Not Found",
    };
  }

  return {
    title: blog.title,
    description: blog.excerpt,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      images: [
        {
          url: `https://avatar.vercel.sh/${blog.title}`,
        },
      ],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { id } = await params;
  const blog = getBlogById(id);

  if (!blog) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link
        href="/blog"
        className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
      </Link>

      <article className="space-y-8">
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

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            {blog.title}
          </h1>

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
          <Image
            src={`https://avatar.vercel.sh/${blog.title}`}
            alt=""
            fill
            className="object-cover"
            priority
          />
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
      </article>
    </div>
  );
}
