import { create } from 'zustand';
import { User as FirebaseUser, onAuthStateChanged } from 'firebase/auth';
import { authRepository } from '../repositories/auth.repository';

interface AuthState {
  user: FirebaseUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setUser: (user: FirebaseUser | null) => void;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoading: true, // Start true because we don't know the state yet on client mount
  isAuthenticated: false,
  
  setUser: (user) => set({ 
    user, 
    isAuthenticated: !!user, 
    isLoading: false 
  }),

  initialize: () => {
    // Only initialize the listener once
    const auth = authRepository.getAuthInstance();
    
    // The listener automatically fires on mount and on every auth state change
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      get().setUser(user);
    });

    // We don't strictly need to return unsubscribe since this is a global store
    // meant to live for the lifetime of the application.
  }
}));
