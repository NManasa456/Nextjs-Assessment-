import { create } from 'zustand';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  phone: string;
  company: { name: string };
  image: string;
}

interface UserState {
  users: User[];
  total: number;
  loading: boolean;
  error: string | null;
  // Cache stores API responses using the URL as the key.
  // This avoids redundant network requests and improves UI responsiveness.
  cache: Record<string, { users: User[], total: number }>;
  fetchUsers: (skip: number, limit: number, search?: string) => Promise<void>;
  
  selectedUser: User | null;
  userCache: Record<string, User>;
  fetchUserById: (id: string) => Promise<void>;
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  total: 0,
  loading: false,
  error: null,
  cache: {},
  
  selectedUser: null,
  userCache: {},

  fetchUsers: async (skip, limit, search = '') => {
    const url = search 
      ? `https://dummyjson.com/users/search?q=${search}&limit=${limit}&skip=${skip}`
      : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;
    
    // Check if we have cached data for this exact query
    const cachedData = get().cache[url];
    if (cachedData) {
      set({ users: cachedData.users, total: cachedData.total, error: null });
      return;
    }

    set({ loading: true, error: null });
    try {
      const res = await fetch(url);
      const data = await res.json();
      
      // Update state and save to cache
      set((state) => ({ 
        users: data.users, 
        total: data.total, 
        loading: false,
        cache: { ...state.cache, [url]: { users: data.users, total: data.total } }
      }));
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  fetchUserById: async (id) => {
    // Check cache first
    const cachedUser = get().userCache[id];
    if (cachedUser) {
      set({ selectedUser: cachedUser, error: null });
      return;
    }

    set({ loading: true, error: null, selectedUser: null });
    try {
      const res = await fetch(`https://dummyjson.com/users/${id}`);
      const data = await res.json();
      
      set((state) => ({ 
        selectedUser: data, 
        loading: false,
        userCache: { ...state.userCache, [id]: data }
      }));
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  }
}));
