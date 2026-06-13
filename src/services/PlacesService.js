import { Place } from '../models/Place';
import { Location as LocationModel } from '../models/Location';
import axios from 'axios';

// Mock data for places - in production, use real API
const MOCK_PLACES = {
  malls: [
    {
      id: 'mall_1',
      name: 'Central Shopping Mall',
      type: 'mall',
      latitude: 40.7128,
      longitude: -74.006,
      address: '123 Main St, New York, NY',
      rating: 4.5,
      image: 'https://via.placeholder.com/200?text=Central+Mall',
    },
    {
      id: 'mall_2',
      name: 'Downtown Mall',
      type: 'mall',
      latitude: 40.713,
      longitude: -74.005,
      address: '456 Park Ave, New York, NY',
      rating: 4.2,
      image: 'https://via.placeholder.com/200?text=Downtown+Mall',
    },
  ],
  gas_stations: [
    {
      id: 'gas_1',
      name: 'Quick Fill Gas Station',
      type: 'gas_station',
      latitude: 40.715,
      longitude: -74.008,
      address: '789 Broadway, New York, NY',
      rating: 4.1,
      image: 'https://via.placeholder.com/200?text=Quick+Fill',
    },
    {
      id: 'gas_2',
      name: 'Speedy Gas Station',
      type: 'gas_station',
      latitude: 40.711,
      longitude: -74.004,
      address: '321 Fifth Ave, New York, NY',
      rating: 3.9,
      image: 'https://via.placeholder.com/200?text=Speedy+Gas',
    },
  ],
  charging_stations: [
    {
      id: 'charge_1',
      name: 'EV Charging Hub',
      type: 'charging_station',
      latitude: 40.712,
      longitude: -74.007,
      address: '555 Madison Ave, New York, NY',
      rating: 4.6,
      image: 'https://via.placeholder.com/200?text=EV+Hub',
    },
    {
      id: 'charge_2',
      name: 'Fast Charge Station',
      type: 'charging_station',
      latitude: 40.714,
      longitude: -74.009,
      address: '777 Lexington Ave, New York, NY',
      rating: 4.3,
      image: 'https://via.placeholder.com/200?text=Fast+Charge',
    },
  ],
};

export class PlacesService {
  constructor() {
    this.places = [];
    this.selectedCategory = 'all'; // 'all', 'mall', 'gas_station', 'charging_station'
  }

  // Find nearby places
  async findNearbyPlaces(currentLocation, radiusKm = 5) {
    try {
      if (!currentLocation || !currentLocation.isValid()) {
        throw new Error('Invalid location');
      }

      // Combine all mock places
      const allPlaces = [
        ...MOCK_PLACES.malls,
        ...MOCK_PLACES.gas_stations,
        ...MOCK_PLACES.charging_stations,
      ];

      // Create Place objects and calculate distances
      const placesWithDistance = allPlaces
        .map((placeData) => {
          const place = new Place(
            placeData.id,
            placeData.name,
            placeData.type,
            placeData.latitude,
            placeData.longitude,
            placeData.address,
            0,
            placeData.rating,
            placeData.image
          );

          const placeLocation = new LocationModel(
            place.latitude,
            place.longitude,
            0,
            0,
            0,
            0,
            null
          );

          place.distance = currentLocation.distanceTo(placeLocation);
          return place;
        })
        .filter((place) => place.distance <= radiusKm)
        .sort((a, b) => a.distance - b.distance);

      this.places = placesWithDistance;
      return placesWithDistance;
    } catch (error) {
      console.error('Find Nearby Places Error:', error);
      throw error;
    }
  }

  // Filter places by type
  getPlacesByType(type) {
    if (type === 'all') {
      return this.places;
    }
    return this.places.filter((place) => place.type === type);
  }

  // Get all unique types
  getAvailableTypes() {
    const types = new Set(this.places.map((place) => place.type));
    return Array.from(types);
  }

  // Get place by ID
  getPlaceById(placeId) {
    return this.places.find((place) => place.id === placeId);
  }

  // Get places sorted by distance
  getPlacesSortedByDistance() {
    return [...this.places].sort((a, b) => a.distance - b.distance);
  }

  // Get places sorted by rating
  getPlacesSortedByRating() {
    return [...this.places].sort((a, b) => b.rating - a.rating);
  }

  // Set selected category filter
  setSelectedCategory(category) {
    this.selectedCategory = category;
  }

  // Get filtered places based on selected category
  getFilteredPlaces() {
    return this.getPlacesByType(this.selectedCategory);
  }

  // Search places by name
  searchPlaces(searchQuery) {
    const query = searchQuery.toLowerCase();
    return this.places.filter(
      (place) =>
        place.name.toLowerCase().includes(query) ||
        place.address.toLowerCase().includes(query)
    );
  }

  // Get statistics
  getStatistics() {
    return {
      totalPlaces: this.places.length,
      malls: this.places.filter((p) => p.type === 'mall').length,
      gasStations: this.places.filter((p) => p.type === 'gas_station').length,
      chargingStations: this.places.filter((p) => p.type === 'charging_station').length,
      avgDistance:
        this.places.length > 0
          ? (this.places.reduce((sum, p) => sum + p.distance, 0) / this.places.length).toFixed(2)
          : 0,
    };
  }
}

export const placesService = new PlacesService();
