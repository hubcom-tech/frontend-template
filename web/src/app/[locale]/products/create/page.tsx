'use client';

import { ProductForm } from '@/features/products/components/ProductForm';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { toast } from 'sonner';
import { productHooks } from '@/features/products/hooks/useProducts';

export default function CreateProductPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);


  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Create New Product</h1>
      <div className="bg-card p-6 rounded-xl border shadow-sm">
        {/* <ProductForm onSubmit={handleSubmit} isLoading={isLoading} /> */}
      </div>
    </div>
  );
}
