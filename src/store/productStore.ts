import { create } from 'zustand';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  thumbnail: string;
  images: string[];
}

interface ProductState {
  products: Product[];
  total: number;
  loading: boolean;
  error: string | null;
  categories: string[];
  
  // Client-side cache to minimize redundant network requests and provide instant UI updates
  // Cache keys are the API URLs
  cache: Record<string, { products: Product[], total: number }>;
  productCache: Record<string, Product>;
  
  fetchProducts: (skip: number, limit: number, search?: string, category?: string) => Promise<void>;
  fetchCategories: () => Promise<void>;
  
  selectedProduct: Product | null;
  fetchProductById: (id: string) => Promise<void>;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  total: 0,
  loading: false,
  error: null,
  categories: [],
  cache: {},
  productCache: {},
  selectedProduct: null,
  
  fetchProducts: async (skip, limit, search = '', category = '') => {
    let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
    if (search) {
      url = `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`;
    } else if (category) {
      url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
    }
    
    // Use cached data if available
    const cachedData = get().cache[url];
    if (cachedData) {
      set({ products: cachedData.products, total: cachedData.total, error: null });
      return;
    }

    set({ loading: true, error: null });
    try {
      const res = await fetch(url);
      const data = await res.json();
      
      set((state) => ({ 
        products: data.products, 
        total: data.total, 
        loading: false,
        cache: { ...state.cache, [url]: { products: data.products, total: data.total } }
      }));
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  fetchCategories: async () => {
    // Only fetch if empty to act as a simple cache
    if (get().categories.length > 0) return;
    
    try {
      const res = await fetch('https://dummyjson.com/products/categories');
      const data = await res.json();
      const formattedCategories = data.map((item: any) => typeof item === 'string' ? item : item.slug);
      set({ categories: formattedCategories });
    } catch (err: any) {
      console.error(err);
    }
  },

  fetchProductById: async (id) => {
    // Check cache first
    const cachedProduct = get().productCache[id];
    if (cachedProduct) {
      set({ selectedProduct: cachedProduct, error: null });
      return;
    }

    set({ loading: true, error: null, selectedProduct: null });
    try {
      const res = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await res.json();
      
      set((state) => ({ 
        selectedProduct: data, 
        loading: false,
        productCache: { ...state.productCache, [id]: data }
      }));
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  }
}));
