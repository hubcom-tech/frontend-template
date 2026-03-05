import { BlogDetailView } from '@/features/blog/views/BlogDetailView';
import { Metadata } from 'next';
import { blogServices } from '@/features/blog/services/blogService';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const res = await blogServices.getBlog(id);
  const blog = res.data;

  if (!blog) {
    return {
      title: 'Blog Post Not Found',
    };
  }

  return {
    title: blog.title,
    description: blog.description,
    openGraph: {
      title: blog.title,
      description: blog.description,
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

  return <BlogDetailView id={id} />;
}
