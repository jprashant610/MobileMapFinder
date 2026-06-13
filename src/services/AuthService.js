import * as Google from 'expo-auth-session/providers/google';
import * as SecureStore from 'expo-secure-store';
import { User } from '../models/User';

const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com';

export class AuthService {
  constructor() {
    this.user = null;
    this.isLoading = false;
  }

  // Google Sign-In
  async initGoogleAuth(request, promptAsync) {
    try {
      this.isLoading = true;
      if (!request) {
        console.error('Google auth request not available');
        return null;
      }

      const result = await promptAsync();
      if (result?.type === 'success') {
        const { id_token, access_token } = result.params;
        return await this.handleGoogleSignIn(id_token, access_token);
      }
      return null;
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      throw error;
    } finally {
      this.isLoading = false;
    }
  }

  async handleGoogleSignIn(idToken, accessToken) {
    try {
      // In a real app, verify token with backend
      const payload = this.decodeJWT(idToken);

      const user = new User(
        payload.sub,
        payload.name,
        payload.email,
        null,
        'google',
        accessToken,
        `session_${Date.now()}`
      );

      // Save to secure storage
      await this.saveUserToSecureStorage(user);
      this.user = user;
      return user;
    } catch (error) {
      console.error('Google Sign-In Handle Error:', error);
      throw error;
    }
  }

  // Phone Number OTP Sign-In
  async sendOTP(phoneNumber) {
    try {
      // Mock OTP sending - in production, use a backend service
      const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
      console.log(`OTP for ${phoneNumber}: ${otpCode}`);

      // Store OTP temporarily
      await SecureStore.setItemAsync(`otp_${phoneNumber}`, otpCode);
      return true;
    } catch (error) {
      console.error('Send OTP Error:', error);
      throw error;
    }
  }

  async verifyOTP(phoneNumber, otpCode) {
    try {
      const storedOTP = await SecureStore.getItemAsync(`otp_${phoneNumber}`);

      if (storedOTP !== otpCode) {
        throw new Error('Invalid OTP');
      }

      const user = new User(
        `user_${Date.now()}`,
        'User',
        `${phoneNumber}@phone.local`,
        phoneNumber,
        'phone',
        null,
        `session_${Date.now()}`
      );

      await this.saveUserToSecureStorage(user);
      this.user = user;

      // Clear OTP after verification
      await SecureStore.deleteItemAsync(`otp_${phoneNumber}`);
      return user;
    } catch (error) {
      console.error('Verify OTP Error:', error);
      throw error;
    }
  }

  // Utility: Decode JWT (simple base64 decode - not production-ready)
  decodeJWT(token) {
    try {
      const parts = token.split('.');
      const decodedPayload = JSON.parse(atob(parts[1]));
      return decodedPayload;
    } catch (error) {
      console.error('JWT Decode Error:', error);
      return {};
    }
  }

  // Secure Storage
  async saveUserToSecureStorage(user) {
    try {
      await SecureStore.setItemAsync('user', JSON.stringify(user.toJSON()));
    } catch (error) {
      console.error('Save User Error:', error);
    }
  }

  async getUserFromSecureStorage() {
    try {
      const userData = await SecureStore.getItemAsync('user');
      return userData ? User.fromJSON(JSON.parse(userData)) : null;
    } catch (error) {
      console.error('Get User Error:', error);
      return null;
    }
  }

  async logout() {
    try {
      await SecureStore.deleteItemAsync('user');
      this.user = null;
      return true;
    } catch (error) {
      console.error('Logout Error:', error);
      throw error;
    }
  }

  async restoreSession() {
    try {
      const user = await this.getUserFromSecureStorage();
      this.user = user;
      return user;
    } catch (error) {
      console.error('Restore Session Error:', error);
      return null;
    }
  }

  isAuthenticated() {
    return !!(this.user && this.user.isAuthenticated());
  }
}

export const authService = new AuthService();
