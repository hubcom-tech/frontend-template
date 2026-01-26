import { CreateProductDTO, Product } from '../types';

const products: Product[] = [
  {
    id: '1',
    name: 'Neo-Tokyo Hoodie',
    description: 'A premium hoodie featuring cyberpunk aesthetics and high-quality materials.',
    price: 89.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Apparel',
  },
  {
    id: '2',
    name: 'Quantum Sneakers',
    description: 'Sneakers designed for comfort and style in the metaverse.',
    price: 129.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Footwear',
  },
  {
    id: '3',
    name: 'Holo-Visor v1',
    description: 'Augmented reality visor for enhanced daily interactions.',
    price: 299.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Accessories',
  },
  {
    id: '4',
    name: 'Cyber-Katana Replica',
    description: 'High-fidelity replica of a legendary cyber-katana. For display only.',
    price: 149.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Collectibles',
  },
  {
    id: '5',
    name: 'Neural Link Headset',
    description: 'Direct neural interface for seamless digital connection.',
    price: 599.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Electronics',
  },
  {
    id: '6',
    name: 'Plasma Cannon Toy',
    description: 'Safe for kids, realistic lights and sounds.',
    price: 49.99,
    image: 'https://placehold.co/600x600/1a1a1a/ffffff?text=Plasma+Toy',
    category: 'Toys',
  },
  {
    id: '7',
    name: 'Gravity Boots',
    description: 'Defy gravity with these mag-lev boots.',
    price: 249.99,
    image: 'https://placehold.co/600x600/1a1a1a/ffffff?text=Gravity+Boots',
    category: 'Footwear',
  },
  {
    id: '8',
    name: 'Stealth Jacket',
    description: 'Light-bending fabric for urban camouflage.',
    price: 399.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Apparel',
  },
  {
    id: '9',
    name: 'Data Pad Pro',
    description: 'Rugged tablet for field operations.',
    price: 899.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Electronics',
  },
  {
    id: '10',
    name: 'Smart Monocle',
    description: 'Classic style meets modern tech.',
    price: 199.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Accessories',
  },
  {
    id: '11',
    name: 'Cybernetic Arm Sleeve',
    description: 'Decorative sleeve with moving parts.',
    price: 79.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Cosplay',
  },
  {
    id: '12',
    name: 'LED Face Mask',
    description: 'Programmable LED mask for anonymity.',
    price: 59.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Accessories',
  },
  {
    id: '13',
    name: 'Drone Companion',
    description: 'Follow-me drone with 4K camera.',
    price: 499.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Electronics',
  },
  {
    id: '14',
    name: 'Holo-Watch',
    description: 'Projects time and notifications into thin air.',
    price: 299.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Accessories',
  },
  {
    id: '15',
    name: 'Nano-Fiber Shirt',
    description: 'Stain resistant and ultra-durable.',
    price: 89.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Apparel',
  },
  {
    id: '16',
    name: 'Energy Drink - Void',
    description: 'The taste of the void. Verified safe.',
    price: 5.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Food',
  },
  {
    id: '17',
    name: 'Pixel Art Frame',
    description: 'Digital frame for your NFT art.',
    price: 199.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Home',
  },
  {
    id: '18',
    name: 'Retro Console',
    description: 'Plays all pre-21st century games.',
    price: 149.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Electronics',
  },
  {
    id: '19',
    name: 'Laser Pointer 5000',
    description: 'Industrial strength laser pointer.',
    price: 99.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Gadgets',
  },
  {
    id: '20',
    name: 'Hover Board',
    description: 'Actually hovers (on magnetic surfaces only).',
    price: 999.99,
    image:
      'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Vehicles',
  },
];

export const getProducts = () => products;

export const getProductById = (id: string) => products.find((p) => p.id === id);

export const createProduct = (product: CreateProductDTO) => {
  const newProduct = { ...product, id: Math.random().toString(36).substr(2, 9) };
  products.push(newProduct);
  return newProduct;
};

export const updateProduct = (id: string, updates: Partial<Product>) => {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  products[index] = { ...products[index], ...updates };
  return products[index];
};

export const deleteProduct = (id: string) => {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
};
