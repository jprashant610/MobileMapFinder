import { create } from 'zustand';
import { authService } from '../services/AuthService';

// AuthViewModel using Zustand for state management
export const useAuthViewModel = create((set) => ({
  user: null,
  isLoading: false,
  error: null,

  // Initialize authentication
  initAuth: async () => {
    set({ isLoading: true });
    try {
      const user = await authService.restoreSession();
      set({ user, isLoading: false, error: null });
      return user;
    } catch (error) {
      console.error('Init Auth Error:', error);
      set({ isLoading: false, error: error.message });
    }
  },

  // Google Sign-In
  signInWithGoogle: async (googleRequest, promptAsync) => {
    set({ isLoading: true });
    try {
      const user = await authService.initGoogleAuth(googleRequest, promptAsync);
      if (user) {
        set({ user, error: null });
      }
      set({ isLoading: false });
      return user;
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Send OTP to phone number
  sendOTP: async (phoneNumber) => {
    set({ isLoading: true });
    try {
      await authService.sendOTP(phoneNumber);
      set({ isLoading: false, error: null });
      return true;
    } catch (error) {
      console.error('Send OTP Error:', error);
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Verify OTP and sign in
  verifyOTP: async (phoneNumber, otpCode) => {
    set({ isLoading: true });
    try {
      const user = await authService.verifyOTP(phoneNumber, otpCode);
      set({ user, error: null });
      set({ isLoading: false });
      return user;
    } catch (error) {
      console.error('Verify OTP Error:', error);
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Logout
  logout: async () => {
    set({ isLoading: true });
    try {
      await authService.logout();
      set({ user: null, error: null, isLoading: false });
      return true;
    } catch (error) {
      console.error('Logout Error:', error);
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Check if authenticated
  isAuthenticated: () => {
    return authService.isAuthenticated();
  },

  // Clear error
  clearError: () => set({ error: null }),
}));
