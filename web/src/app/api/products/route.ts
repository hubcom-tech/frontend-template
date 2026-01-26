import { NextRequest, NextResponse } from 'next/server';
import { getProducts, createProduct } from '@/features/products/services/store';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');

  const allProducts = getProducts();
  const start = (page - 1) * limit;
  const end = start + limit;
  const products = allProducts.slice(start, end);

  return NextResponse.json(products);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // In a real app, use zod to validate body against CreateProductSchema here
    const newProduct = createProduct(body);
    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
