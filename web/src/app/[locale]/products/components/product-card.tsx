'use client';


import { Product } from '@/shared/product/products.types';
import Image from 'next/image';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="rounded-xl border bg-card text-card-foreground shadow transition-all hover:shadow-lg">
        <div className="aspect-square relative overflow-hidden rounded-t-xl">
          <Image
            src={`https://avatar.vercel.sh/${product.name}`}
            alt={product.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
        </div>
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-semibold text-lg leading-none tracking-tight">{product.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{product.category}</p>
            </div>
            <span className="font-bold text-lg">${product.price}</span>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
        </div>
      </div>
    </Link>
  );
}
