import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  badge?: 'new' | 'sale' | 'trending';
  inStock: boolean;
}

interface ProductState {
  products: Product[];
  categories: string[];
  selectedCategory: string | null;
  searchQuery: string;
  isLoading: boolean;
  setProducts: (products: Product[]) => void;
  setSelectedCategory: (category: string | null) => void;
  setSearchQuery: (query: string) => void;
  getFilteredProducts: () => Product[];
}

// Mock products data
const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Wireless Noise-Canceling Headphones',
    description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life.',
    price: 249.99,
    originalPrice: 349.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80',
    category: 'Electronics',
    rating: 4.8,
    reviews: 1284,
    badge: 'sale',
    inStock: true,
  },
  {
    id: '2',
    name: 'Minimalist Leather Watch',
    description: 'Elegant timepiece with genuine leather strap and sapphire crystal glass.',
    price: 189.00,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80',
    category: 'Accessories',
    rating: 4.9,
    reviews: 856,
    badge: 'trending',
    inStock: true,
  },
  {
    id: '3',
    name: 'Organic Cotton T-Shirt',
    description: 'Sustainable, comfortable everyday tee made from 100% organic cotton.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80',
    category: 'Clothing',
    rating: 4.6,
    reviews: 2341,
    badge: 'new',
    inStock: true,
  },
  {
    id: '4',
    name: 'Smart Home Speaker',
    description: 'Voice-controlled speaker with premium audio and smart home integration.',
    price: 129.99,
    originalPrice: 159.99,
    image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=400&q=80',
    category: 'Electronics',
    rating: 4.7,
    reviews: 3421,
    badge: 'sale',
    inStock: true,
  },
  {
    id: '5',
    name: 'Running Shoes Pro',
    description: 'Lightweight running shoes with responsive cushioning and breathable mesh.',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
    category: 'Footwear',
    rating: 4.8,
    reviews: 1892,
    badge: 'trending',
    inStock: true,
  },
  {
    id: '6',
    name: 'Ceramic Pour-Over Set',
    description: 'Handcrafted ceramic coffee dripper with matching carafe for the perfect brew.',
    price: 64.99,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80',
    category: 'Home',
    rating: 4.9,
    reviews: 428,
    badge: 'new',
    inStock: true,
  },
  {
    id: '7',
    name: 'Ultralight Backpack',
    description: 'Water-resistant backpack with laptop compartment and ergonomic design.',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80',
    category: 'Accessories',
    rating: 4.7,
    reviews: 1567,
    badge: 'sale',
    inStock: true,
  },
  {
    id: '8',
    name: 'Wireless Earbuds',
    description: 'True wireless earbuds with premium sound and 24-hour battery case.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80',
    category: 'Electronics',
    rating: 4.6,
    reviews: 4521,
    inStock: true,
  },
  {
    id: '9',
    name: 'Sustainable Water Bottle',
    description: 'Insulated stainless steel bottle keeps drinks cold for 24 hours.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80',
    category: 'Home',
    rating: 4.8,
    reviews: 2156,
    inStock: true,
  },
  {
    id: '10',
    name: 'Denim Jacket Classic',
    description: 'Timeless denim jacket with vintage wash and comfortable fit.',
    price: 129.00,
    originalPrice: 169.00,
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&q=80',
    category: 'Clothing',
    rating: 4.7,
    reviews: 892,
    badge: 'sale',
    inStock: true,
  },
  {
    id: '11',
    name: 'Yoga Mat Premium',
    description: 'Extra-thick eco-friendly yoga mat with alignment lines.',
    price: 78.00,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&q=80',
    category: 'Fitness',
    rating: 4.9,
    reviews: 1234,
    badge: 'trending',
    inStock: true,
  },
  {
    id: '12',
    name: 'Sunglasses Aviator',
    description: 'Classic aviator sunglasses with polarized lenses and metal frame.',
    price: 159.00,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80',
    category: 'Accessories',
    rating: 4.6,
    reviews: 756,
    badge: 'new',
    inStock: true,
  },
];

const CATEGORIES = ['All', 'Electronics', 'Accessories', 'Clothing', 'Footwear', 'Home', 'Fitness'];

export const useProductStore = create<ProductState>()(
  persist(
    (set, get) => ({
      products: MOCK_PRODUCTS,
      categories: CATEGORIES,
      selectedCategory: null,
      searchQuery: '',
      isLoading: false,

      setProducts: (products) => set({ products }),

      setSelectedCategory: (category) =>
        set({ selectedCategory: category === 'All' ? null : category }),

      setSearchQuery: (query) => set({ searchQuery: query }),

      getFilteredProducts: () => {
        const { products, selectedCategory, searchQuery } = get();
        return products.filter((product) => {
          const matchesCategory =
            !selectedCategory || product.category === selectedCategory;
          const matchesSearch =
            !searchQuery ||
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.description.toLowerCase().includes(searchQuery.toLowerCase());
          return matchesCategory && matchesSearch;
        });
      },
    }),
    {
      name: 'shopflow-products',
      partialize: (state) => ({ products: state.products }),
    }
  )
);
