'use client';

import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ShoppingCart, Star } from 'lucide-react';
import Link from 'next/link';
import { productHooks } from '@/shared/product/product.hooks';

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data: product, isLoading } = productHooks.useGetProduct(id);
const { mutateAsync: deleteProduct } = productHooks.useDeleteProduct();
  const router = useRouter();

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id);
        alert('Product deleted');
        router.push('/products');
      } catch (error) {
        console.error(error);
        alert('Failed to delete product');
      }
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="aspect-square bg-muted animate-pulse rounded-2xl" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 bg-muted animate-pulse rounded" />
            <div className="h-4 w-1/3 bg-muted animate-pulse rounded" />
            <div className="h-24 w-full bg-muted animate-pulse rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (product?.status !== 200) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link
          href="/products"
          className="text-primary hover:underline mt-4 inline-block"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/products"
        className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="relative aspect-square overflow-hidden rounded-2xl border bg-background">
          <Image
            src={`https://avatar.vercel.sh/${product.data.name}`}
            alt={product.data.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex items-center text-sm text-muted-foreground mb-2">
              <span className="bg-secondary px-2.5 py-0.5 rounded-full text-secondary-foreground font-medium">
                {product.data.category}
              </span>
              <div className="ml-auto flex items-center">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                <span>4.8 (120 reviews)</span>
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight">
              {product.data.name}
            </h1>
            <p className="text-3xl font-bold text-primary mt-4">
              ${product.data.price}
            </p>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed">
            {product.data.description}
          </p>

          <div className="pt-6 border-t flex gap-4">
            <button
              className="flex-1 inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors"
              onClick={() => alert(`Added ${product.data.name} to cart!`)}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </button>
            <Link
              href={`/products/edit/${product.data.id}`}
              className="inline-flex items-center justify-center rounded-lg border border-input bg-background px-8 py-4 text-base font-semibold shadow-sm hover:bg-accent hover:text-accent-foreground"
            >
              Edit
            </Link>
            <button
              className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 px-8 py-4 text-base font-semibold text-red-600 shadow-sm hover:bg-red-100"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
