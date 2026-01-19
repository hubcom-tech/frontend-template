'use client';

import { ProductForm } from "../../components/product-form";
import { useRouter, useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { CreateProductDTO } from "@/shared/product/products.types";
import { productHooks } from "../../hooks/product.hooks";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [isSaving, setIsSaving] = useState(false);

  const { data: product, isLoading: isFetching } =
    productHooks.useGetProduct(id);

  const { mutateAsync: updateProduct } = productHooks.useUpdateProduct();

  const handleSubmit = async (data: CreateProductDTO) => {
    setIsSaving(true);
    try {
      await updateProduct({ id, product: data });
      toast.success("Product updated successfully");
      router.push(`/products/${id}`);
      router.refresh();
    } catch (error) {
      toast.error("Failed to update product");
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isFetching) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">Loading...</div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center text-red-500">
        Product not found
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Edit Product</h1>
      <div className="bg-card p-6 rounded-xl border shadow-sm">
        <ProductForm
          initialData={product}
          onSubmit={handleSubmit}
          isLoading={isSaving}
        />
      </div>
    </div>
  );
}
