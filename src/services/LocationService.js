import * as Location from 'expo-location';
import { Location as LocationModel } from '../models/Location';

export class LocationService {
  constructor() {
    this.currentLocation = null;
    this.isTracking = false;
    this.subscribers = [];
  }

  // Request location permission
  async requestLocationPermission() {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Location Permission Error:', error);
      return false;
    }
  }

  // Get current location
  async getCurrentLocation() {
    try {
      const hasPermission = await this.requestLocationPermission();
      if (!hasPermission) {
        throw new Error('Location permission denied');
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      this.currentLocation = new LocationModel(
        location.coords.latitude,
        location.coords.longitude,
        location.coords.accuracy,
        location.coords.altitude,
        location.coords.heading,
        location.coords.speed,
        new Date(location.timestamp)
      );

      this.notifySubscribers();
      return this.currentLocation;
    } catch (error) {
      console.error('Get Current Location Error:', error);
      throw error;
    }
  }

  // Start location tracking
  async startLocationTracking() {
    try {
      const hasPermission = await this.requestLocationPermission();
      if (!hasPermission) {
        throw new Error('Location permission denied');
      }

      this.isTracking = true;

      this.locationSubscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000, // Update every 5 seconds
          distanceInterval: 10, // Or every 10 meters
        },
        (location) => {
          this.currentLocation = new LocationModel(
            location.coords.latitude,
            location.coords.longitude,
            location.coords.accuracy,
            location.coords.altitude,
            location.coords.heading,
            location.coords.speed,
            new Date(location.timestamp)
          );
          this.notifySubscribers();
        }
      );

      return true;
    } catch (error) {
      console.error('Start Location Tracking Error:', error);
      throw error;
    }
  }

  // Stop location tracking
  async stopLocationTracking() {
    try {
      if (this.locationSubscription) {
        this.locationSubscription.remove();
      }
      this.isTracking = false;
      return true;
    } catch (error) {
      console.error('Stop Location Tracking Error:', error);
      throw error;
    }
  }

  // Get address from coordinates
  async getAddressFromCoordinates(latitude, longitude) {
    try {
      const address = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (address && address.length > 0) {
        const addr = address[0];
        return `${addr.street}, ${addr.city}, ${addr.region}`;
      }
      return 'Unknown Location';
    } catch (error) {
      console.error('Get Address Error:', error);
      return 'Unknown Location';
    }
  }

  // Subscribe to location updates
  subscribe(callback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter((sub) => sub !== callback);
    };
  }

  // Notify all subscribers
  notifySubscribers() {
    this.subscribers.forEach((callback) => callback(this.currentLocation));
  }

  // Get current location value
  getLocation() {
    return this.currentLocation;
  }

  // Check if location is available
  hasLocation() {
    return this.currentLocation && this.currentLocation.isValid();
  }
}

export const locationService = new LocationService();
