'use client';

import { ProductForm } from '@/features/products/components/ProductForm';
import { useRouter, useParams } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { productHooks } from '@/features/products/hooks/useProducts';

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [isSaving, setIsSaving] = useState(false);

  const { data: product, isLoading: isFetching } = productHooks.useGetProduct({ customId: id });


  if (isFetching) {
    return <div className="container mx-auto px-4 py-8 text-center">Loading...</div>;
  }

  if (!product) {
    return <div className="container mx-auto px-4 py-8 text-center text-red-500">Product not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Edit Product</h1>
      <div className="bg-card p-6 rounded-xl border shadow-sm">
        {/* <ProductForm initialData={product.data} onSubmit={handleSubmit} isLoading={isSaving} /> */}
      </div>
    </div>
  );
}
