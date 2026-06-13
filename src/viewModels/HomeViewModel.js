import { create } from 'zustand';
import { locationService } from '../services/LocationService';
import { placesService } from '../services/PlacesService';

// HomeViewModel using Zustand for state management
export const useHomeViewModel = create((set, get) => ({
  currentLocation: null,
  places: [],
  filteredPlaces: [],
  selectedCategory: 'all',
  isLoadingLocation: false,
  isLoadingPlaces: false,
  error: null,
  statistics: null,
  searchQuery: '',

  // Initialize location tracking
  initializeLocation: async () => {
    set({ isLoadingLocation: true });
    try {
      const location = await locationService.getCurrentLocation();
      await locationService.startLocationTracking();
      set({ currentLocation: location, error: null });

      // Subscribe to location updates
      locationService.subscribe((newLocation) => {
        set({ currentLocation: newLocation });
      });

      set({ isLoadingLocation: false });
      return location;
    } catch (error) {
      console.error('Initialize Location Error:', error);
      set({ isLoadingLocation: false, error: error.message });
      throw error;
    }
  },

  // Find nearby places
  findNearbyPlaces: async (radiusKm = 5) => {
    set({ isLoadingPlaces: true });
    try {
      const { currentLocation } = get();
      if (!currentLocation) {
        throw new Error('Current location not available');
      }

      const places = await placesService.findNearbyPlaces(currentLocation, radiusKm);
      const stats = placesService.getStatistics();

      set({
        places,
        filteredPlaces: placesService.getFilteredPlaces(),
        error: null,
        statistics: stats,
      });

      set({ isLoadingPlaces: false });
      return places;
    } catch (error) {
      console.error('Find Nearby Places Error:', error);
      set({ isLoadingPlaces: false, error: error.message });
      throw error;
    }
  },

  // Filter places by category
  filterPlacesByCategory: (category) => {
    placesService.setSelectedCategory(category);
    const filtered = placesService.getFilteredPlaces();
    set({ selectedCategory: category, filteredPlaces: filtered });
  },

  // Search places by name
  searchPlaces: (query) => {
    set({ searchQuery: query });
    if (!query.trim()) {
      const { places } = get();
      set({ filteredPlaces: places });
    } else {
      const results = placesService.searchPlaces(query);
      set({ filteredPlaces: results });
    }
  },

  // Sort places by distance
  sortByDistance: () => {
    const sorted = placesService.getPlacesSortedByDistance();
    set({ filteredPlaces: sorted });
  },

  // Sort places by rating
  sortByRating: () => {
    const sorted = placesService.getPlacesSortedByRating();
    set({ filteredPlaces: sorted });
  },

  // Get place details
  getPlaceDetails: (placeId) => {
    return placesService.getPlaceById(placeId);
  },

  // Get all available categories
  getAvailableCategories: () => {
    const types = placesService.getAvailableTypes();
    return ['all', ...types];
  },

  // Refresh places
  refreshPlaces: async (radiusKm = 5) => {
    return get().findNearbyPlaces(radiusKm);
  },

  // Stop location tracking
  stopTracking: async () => {
    try {
      await locationService.stopLocationTracking();
      return true;
    } catch (error) {
      console.error('Stop Tracking Error:', error);
      set({ error: error.message });
      throw error;
    }
  },

  // Clear error
  clearError: () => set({ error: null }),
}));
