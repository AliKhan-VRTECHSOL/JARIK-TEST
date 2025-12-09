import { create } from 'zustand';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
  };
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
}

interface UserStore {
  users: User[];
  filteredUsers: User[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  currentPage: number;
  itemsPerPage: number;
  fetchUsers: () => Promise<void>;
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: number) => void;
  clearError: () => void;
}

export const useUserStore = create<UserStore>((set, get) => ({
  users: [],
  filteredUsers: [],
  loading: false,
  error: null,
  searchQuery: '',
  currentPage: 1,
  itemsPerPage: 5,

  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      const apiUrl = typeof window !== 'undefined' 
        ? `${window.location.origin}/api/users`
        : '/api/users';
      
      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }
      
      const users: User[] = await response.json();
      
      if (!Array.isArray(users)) {
        throw new Error('Invalid data format received');
      }
      
      set({ users, filteredUsers: users, loading: false, error: null, currentPage: 1 });
    } catch (error) {
      console.error('Error fetching users:', error);
      set({
        loading: false,
        error: error instanceof Error ? error.message : 'An error occurred while fetching users',
      });
    }
  },

  setSearchQuery: (query: string) => {
    const { users } = get();
    const lowerQuery = query.toLowerCase();
    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(lowerQuery) ||
        user.email.toLowerCase().includes(lowerQuery)
    );
    set({
      searchQuery: query,
      filteredUsers: filtered,
      currentPage: 1,
    });
  },

  setCurrentPage: (page: number) => {
    set({ currentPage: page });
  },

  clearError: () => {
    set({ error: null });
  },
}));

