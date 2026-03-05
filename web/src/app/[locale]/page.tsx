'use client';

import { ProductCard } from '@/features/products/components/ProductCard';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { productHooks } from '@/features/products/hooks/useProducts';
import { blogHooks } from '@/features/blog/hooks/useBlog';

export default function HomePage() {
  const { data: products, isLoading } = productHooks.useGetProducts({});
  console.log(products);
  const { data: blogs, isLoading: isLoadingBlogs } = blogHooks.useGetBlogs({});
  console.log(blogs);
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="py-20 text-center space-y-4">
        <h1 className="text-5xl font-bold tracking-tight">Future Commerce</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Experience the next generation of digital asset trading and commerce. Seamlessly integrated with modern
          technology and modern design.
        </p>
        <div className="pt-4">
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            Browse Collection <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Products</h2>
          <Link href="/products" className="text-primary hover:underline">
            View All
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-3/4 rounded-xl bg-muted animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products?.data?.items.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
