import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import * as Google from 'expo-auth-session/providers/google';
import { useAuthViewModel } from '../viewModels/AuthViewModel';

const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';

const LoginScreen = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [showOTPInput, setShowOTPInput] = useState(false);
  const [loginMethod, setLoginMethod] = useState(null); // 'google' or 'phone'

  const {
    signInWithGoogle,
    sendOTP,
    verifyOTP,
    isLoading,
    error,
    clearError,
  } = useAuthViewModel();

  // Google Auth Setup
  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: GOOGLE_CLIENT_ID,
    scopes: ['profile', 'email'],
  });

  useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
      clearError();
    }
  }, [error]);

  // Handle Google Sign-In
  const handleGoogleSignIn = async () => {
    try {
      setLoginMethod('google');
      await signInWithGoogle(request, promptAsync);
    } catch (err) {
      console.error('Google Sign-In Error:', err);
    }
  };

  // Handle Send OTP
  const handleSendOTP = async () => {
    if (!phoneNumber.trim()) {
      Alert.alert('Error', 'Please enter a valid phone number');
      return;
    }

    try {
      setLoginMethod('phone');
      await sendOTP(phoneNumber);
      setShowOTPInput(true);
      Alert.alert('Success', 'OTP sent to your phone number');
    } catch (err) {
      Alert.alert('Error', 'Failed to send OTP');
      console.error('Send OTP Error:', err);
    }
  };

  // Handle Verify OTP
  const handleVerifyOTP = async () => {
    if (!otpCode.trim()) {
      Alert.alert('Error', 'Please enter the OTP code');
      return;
    }

    try {
      await verifyOTP(phoneNumber, otpCode);
    } catch (err) {
      Alert.alert('Error', 'Invalid OTP. Please try again.');
      console.error('Verify OTP Error:', err);
    }
  };

  const handleReset = () => {
    setPhoneNumber('');
    setOtpCode('');
    setShowOTPInput(false);
    setLoginMethod(null);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🗺️ PlaceFinder</Text>
        <Text style={styles.subtitle}>Find Nearby Places</Text>
      </View>

      {!showOTPInput ? (
        <View style={styles.loginOptions}>
          {/* Google Sign-In Button */}
          <TouchableOpacity
            style={[styles.googleButton, isLoading && loginMethod === 'google' && styles.disabled]}
            onPress={handleGoogleSignIn}
            disabled={isLoading || !request}
          >
            {isLoading && loginMethod === 'google' ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Text style={styles.googleButtonText}>🔐 </Text>
                <Text style={styles.googleButtonText}>Sign in with Google</Text>
              </>
            )}
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.divider} />
          </View>

          {/* Phone Number Section */}
          <View style={styles.phoneSection}>
            <Text style={styles.phoneLabel}>Sign in with Phone Number</Text>
            <TextInput
              style={styles.phoneInput}
              placeholder="Enter your phone number"
              placeholderTextColor="#999"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              editable={!isLoading}
              keyboardType="phone-pad"
            />
            <TouchableOpacity
              style={[styles.otpButton, isLoading && loginMethod === 'phone' && styles.disabled]}
              onPress={handleSendOTP}
              disabled={isLoading}
            >
              {isLoading && loginMethod === 'phone' ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.otpButtonText}>Send OTP</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.otpSection}>
          <Text style={styles.otpTitle}>Enter OTP Code</Text>
          <Text style={styles.otpSubtitle}>Code sent to {phoneNumber}</Text>

          <TextInput
            style={styles.otpInput}
            placeholder="Enter 6-digit OTP"
            placeholderTextColor="#999"
            value={otpCode}
            onChangeText={setOtpCode}
            editable={!isLoading}
            keyboardType="number-pad"
            maxLength={6}
          />

          <TouchableOpacity
            style={[styles.verifyButton, isLoading && styles.disabled]}
            onPress={handleVerifyOTP}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.verifyButtonText}>Verify OTP</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={handleReset}
            disabled={isLoading}
          >
            <Text style={styles.backButtonText}>← Back to Login</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Error Message */}
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>⚠️ {error}</Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingVertical: 60,
    paddingHorizontal: 20,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#e3f2fd',
  },
  loginOptions: {
    padding: 20,
    marginTop: 30,
  },
  googleButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  googleButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#ddd',
  },
  dividerText: {
    marginHorizontal: 10,
    color: '#999',
    fontSize: 14,
  },
  phoneSection: {
    marginTop: 10,
  },
  phoneLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  phoneInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 12,
    backgroundColor: '#fff',
    color: '#333',
  },
  otpButton: {
    backgroundColor: '#34C759',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  otpButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  otpSection: {
    padding: 20,
    marginTop: 20,
  },
  otpTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  otpSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 24,
  },
  otpInput: {
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    backgroundColor: '#fff',
    color: '#333',
    letterSpacing: 4,
  },
  verifyButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  backButton: {
    marginTop: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '500',
  },
  disabled: {
    opacity: 0.6,
  },
  errorContainer: {
    backgroundColor: '#ffebee',
    margin: 20,
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#f44336',
  },
  errorText: {
    color: '#c62828',
    fontSize: 14,
  },
});

export default LoginScreen;
