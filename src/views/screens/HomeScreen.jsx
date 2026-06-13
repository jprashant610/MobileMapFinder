import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  Modal,
} from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import { useHomeViewModel } from '../viewModels/HomeViewModel';
import { useAuthViewModel } from '../viewModels/AuthViewModel';

const HomeScreen = ({ navigation }) => {
  const {
    currentLocation,
    places,
    filteredPlaces,
    selectedCategory,
    isLoadingLocation,
    isLoadingPlaces,
    error,
    statistics,
    initializeLocation,
    findNearbyPlaces,
    filterPlacesByCategory,
    searchPlaces,
    stopTracking,
    clearError,
  } = useHomeViewModel();

  const { logout, user } = useAuthViewModel();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [showPlaceModal, setShowPlaceModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [radius, setRadius] = useState(5);

  // Initialize location on component mount
  useEffect(() => {
    const initApp = async () => {
      try {
        await initializeLocation();
      } catch (err) {
        Alert.alert('Error', 'Failed to initialize location. Please check permissions.');
      }
    };
    initApp();

    // Cleanup on unmount
    return () => {
      stopTracking();
    };
  }, []);

  // Find nearby places when location is available
  useEffect(() => {
    if (currentLocation) {
      findNearbyPlaces(radius);
    }
  }, [currentLocation, radius]);

  // Handle refresh
  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await findNearbyPlaces(radius);
    } catch (err) {
      Alert.alert('Error', 'Failed to refresh places');
    } finally {
      setRefreshing(false);
    }
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      Alert.alert('Error', 'Failed to logout');
    }
  };

  // Get category buttons
  const categories = ['all', 'mall', 'gas_station', 'charging_station'];
  const categoryLabels = {
    all: '📍 All Places',
    mall: '🏬 Malls',
    gas_station: '⛽ Gas Stations',
    charging_station: '🔌 Charging',
  };

  // Get available categories dynamically
  const availableCategories = [
    'all',
    ...new Set(places.map((p) => p.type)),
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>PlaceFinder</Text>
          <Text style={styles.headerSubtitle}>
            {user?.name || 'User'} • {places.length} places found
          </Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>🚪</Text>
        </TouchableOpacity>
      </View>

      {/* Loading State */}
      {isLoadingLocation ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Getting your location...</Text>
        </View>
      ) : currentLocation ? (
        <>
          {/* Map */}
          <View style={styles.mapContainer}>
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: currentLocation.latitude,
                longitude: currentLocation.longitude,
                latitudeDelta: 0.05,
                longitudeDelta: 0.05,
              }}
              region={{
                latitude: currentLocation.latitude,
                longitude: currentLocation.longitude,
                latitudeDelta: 0.05,
                longitudeDelta: 0.05,
              }}
            >
              {/* User Location Marker */}
              <Marker
                coordinate={{
                  latitude: currentLocation.latitude,
                  longitude: currentLocation.longitude,
                }}
                title="Your Location"
              >
                <View style={styles.userMarker}>
                  <Text style={styles.userMarkerText}>📍</Text>
                </View>
              </Marker>

              {/* Radius Circle */}
              <Circle
                center={{
                  latitude: currentLocation.latitude,
                  longitude: currentLocation.longitude,
                }}
                radius={radius * 1000} // Convert km to meters
                fillColor="rgba(0, 122, 255, 0.1)"
                strokeColor="rgba(0, 122, 255, 0.3)"
              />

              {/* Place Markers */}
              {filteredPlaces.map((place) => (
                <Marker
                  key={place.id}
                  coordinate={{
                    latitude: place.latitude,
                    longitude: place.longitude,
                  }}
                  title={place.name}
                  description={place.getTypeLabel()}
                  onPress={() => {
                    setSelectedPlace(place);
                    setShowPlaceModal(true);
                  }}
                >
                  <View
                    style={[
                      styles.placeMarker,
                      { backgroundColor: place.getTypeColor() },
                    ]}
                  >
                    <Text style={styles.placeMarkerText}>
                      {place.type === 'mall' && '🏬'}
                      {place.type === 'gas_station' && '⛽'}
                      {place.type === 'charging_station' && '🔌'}
                    </Text>
                  </View>
                </Marker>
              ))}
            </MapView>
          </View>

          {/* Radius Selector */}
          <View style={styles.radiusSelector}>
            <Text style={styles.radiusSelectorLabel}>Search Radius: {radius} km</Text>
            <View style={styles.radiusButtons}>
              {[2, 5, 10, 20].map((r) => (
                <TouchableOpacity
                  key={r}
                  style={[
                    styles.radiusButton,
                    radius === r && styles.radiusButtonActive,
                  ]}
                  onPress={() => setRadius(r)}
                >
                  <Text
                    style={[
                      styles.radiusButtonText,
                      radius === r && styles.radiusButtonTextActive,
                    ]}
                  >
                    {r}km
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Category Filters */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}
            contentContainerStyle={styles.categoryContent}
          >
            {availableCategories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryButton,
                  selectedCategory === category && styles.categoryButtonActive,
                ]}
                onPress={() => filterPlacesByCategory(category)}
              >
                <Text
                  style={[
                    styles.categoryButtonText,
                    selectedCategory === category && styles.categoryButtonTextActive,
                  ]}
                >
                  {categoryLabels[category]}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Statistics */}
          {statistics && (
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{statistics.totalPlaces}</Text>
                <Text style={styles.statLabel}>Total</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{statistics.malls}</Text>
                <Text style={styles.statLabel}>Malls</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{statistics.gasStations}</Text>
                <Text style={styles.statLabel}>Gas</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{statistics.chargingStations}</Text>
                <Text style={styles.statLabel}>Charging</Text>
              </View>
            </View>
          )}

          {/* Places List */}
          <View style={styles.placesListContainer}>
            <Text style={styles.placesListTitle}>
              Nearby Places ({filteredPlaces.length})
            </Text>
            {isLoadingPlaces ? (
              <ActivityIndicator size="small" color="#007AFF" />
            ) : filteredPlaces.length > 0 ? (
              <FlatList
                data={filteredPlaces}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                renderItem={({ item: place }) => (
                  <TouchableOpacity
                    style={styles.placeItem}
                    onPress={() => {
                      setSelectedPlace(place);
                      setShowPlaceModal(true);
                    }}
                  >
                    <View
                      style={[
                        styles.placeItemIcon,
                        { backgroundColor: place.getTypeColor() },
                      ]}
                    >
                      <Text style={styles.placeItemIconText}>
                        {place.type === 'mall' && '🏬'}
                        {place.type === 'gas_station' && '⛽'}
                        {place.type === 'charging_station' && '🔌'}
                      </Text>
                    </View>
                    <View style={styles.placeItemContent}>
                      <Text style={styles.placeItemName}>{place.name}</Text>
                      <Text style={styles.placeItemAddress}>{place.address}</Text>
                      <View style={styles.placeItemFooter}>
                        <Text style={styles.placeItemDistance}>
                          📍 {place.distance.toFixed(1)} km
                        </Text>
                        <Text style={styles.placeItemRating}>⭐ {place.rating}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                )}
              />
            ) : (
              <Text style={styles.noPlacesText}>No places found in this radius</Text>
            )}
          </View>
        </>
      ) : (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>Unable to get location</Text>
        </View>
      )}

      {/* Place Details Modal */}
      {selectedPlace && (
        <Modal
          visible={showPlaceModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowPlaceModal(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <TouchableOpacity
                style={styles.modalClose}
                onPress={() => setShowPlaceModal(false)}
              >
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>

              <View
                style={[
                  styles.modalHeader,
                  { backgroundColor: selectedPlace.getTypeColor() },
                ]}
              >
                <Text style={styles.modalHeaderIcon}>
                  {selectedPlace.type === 'mall' && '🏬'}
                  {selectedPlace.type === 'gas_station' && '⛽'}
                  {selectedPlace.type === 'charging_station' && '🔌'}
                </Text>
              </View>

              <View style={styles.modalBody}>
                <Text style={styles.modalName}>{selectedPlace.name}</Text>
                <Text style={styles.modalType}>{selectedPlace.getTypeLabel()}</Text>

                <View style={styles.modalDetail}>
                  <Text style={styles.modalDetailLabel}>Address:</Text>
                  <Text style={styles.modalDetailValue}>{selectedPlace.address}</Text>
                </View>

                <View style={styles.modalDetail}>
                  <Text style={styles.modalDetailLabel}>Distance:</Text>
                  <Text style={styles.modalDetailValue}>
                    {selectedPlace.distance.toFixed(2)} km away
                  </Text>
                </View>

                <View style={styles.modalDetail}>
                  <Text style={styles.modalDetailLabel}>Rating:</Text>
                  <Text style={styles.modalDetailValue}>
                    ⭐ {selectedPlace.rating} / 5
                  </Text>
                </View>

                <TouchableOpacity style={styles.modalButton}>
                  <Text style={styles.modalButtonText}>Get Directions</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}

      {/* Error Message */}
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorNotificationText}>⚠️ {error}</Text>
          <TouchableOpacity onPress={clearError}>
            <Text style={styles.errorDismiss}>Dismiss</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 24,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#e3f2fd',
    marginTop: 2,
  },
  logoutButton: {
    padding: 8,
  },
  logoutButtonText: {
    fontSize: 24,
  },
  mapContainer: {
    flex: 1,
    height: 300,
  },
  map: {
    flex: 1,
  },
  userMarker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  userMarkerText: {
    fontSize: 18,
  },
  placeMarker: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  placeMarkerText: {
    fontSize: 16,
  },
  radiusSelector: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  radiusSelectorLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  radiusButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  radiusButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    backgroundColor: '#f0f0f0',
  },
  radiusButtonActive: {
    backgroundColor: '#007AFF',
  },
  radiusButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
  },
  radiusButtonTextActive: {
    color: '#fff',
  },
  categoryScroll: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  categoryContent: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  categoryButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginHorizontal: 4,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  categoryButtonActive: {
    backgroundColor: '#007AFF',
  },
  categoryButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
  },
  categoryButtonTextActive: {
    color: '#fff',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statLabel: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
  },
  placesListContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  placesListTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  placeItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  placeItemIcon: {
    width: 45,
    height: 45,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  placeItemIconText: {
    fontSize: 20,
  },
  placeItemContent: {
    flex: 1,
  },
  placeItemName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  placeItemAddress: {
    fontSize: 11,
    color: '#666',
    marginTop: 2,
  },
  placeItemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  placeItemDistance: {
    fontSize: 10,
    color: '#007AFF',
    fontWeight: '500',
  },
  placeItemRating: {
    fontSize: 10,
    color: '#FF9800',
    fontWeight: '500',
  },
  noPlacesText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 14,
    marginTop: 20,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#666',
  },
  errorText: {
    fontSize: 14,
    color: '#999',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 20,
    maxHeight: '80%',
  },
  modalClose: {
    alignSelf: 'flex-end',
    paddingRight: 16,
    paddingTop: 12,
    zIndex: 10,
  },
  modalCloseText: {
    fontSize: 24,
    color: '#666',
  },
  modalHeader: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalHeaderIcon: {
    fontSize: 48,
  },
  modalBody: {
    padding: 20,
  },
  modalName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  modalType: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  modalDetail: {
    marginBottom: 12,
  },
  modalDetailLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  modalDetailValue: {
    fontSize: 14,
    color: '#333',
    marginTop: 4,
  },
  modalButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  errorContainer: {
    backgroundColor: '#ffebee',
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ffcdd2',
  },
  errorNotificationText: {
    color: '#c62828',
    fontSize: 12,
    flex: 1,
  },
  errorDismiss: {
    color: '#007AFF',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default HomeScreen;
