# Customization & Extension Guide

## Customizing the App

### 1. Change App Name & Branding

**In `app.json`:**
```json
{
  "expo": {
    "name": "Your App Name",
    "slug": "your-app-slug",
    "icon": "./assets/icon.png"
  }
}
```

### 2. Update Colors

All colors are defined in the `StyleSheet` objects in each screen.

**Change Primary Color (Currently: #007AFF):**

Find and replace in all files:
- `src/views/screens/LoginScreen.jsx`
- `src/views/screens/HomeScreen.jsx`
- `app.json`

Example:
```javascript
// Before
backgroundColor: '#007AFF'

// After
backgroundColor: '#YOUR_COLOR'
```

### 3. Add Custom Icons

Place your app icons in `assets/` folder and update references in `app.json`:

```json
{
  "icon": "./assets/your-icon.png",
  "ios": {
    "icon": "./assets/ios-icon.png"
  },
  "android": {
    "adaptiveIcon": {
      "foregroundImage": "./assets/android-foreground.png",
      "backgroundColor": "#ffffff"
    }
  }
}
```

### 4. Customize Place Types

**Current place types:** mall, gas_station, charging_station

To add new types:

1. **Update `Place.js` model:**
```javascript
getTypeColor() {
  switch (this.type) {
    case 'restaurant':
      return '#FF9F43';
    // ... other cases
  }
}

getTypeLabel() {
  switch (this.type) {
    case 'restaurant':
      return '🍽️ Restaurant';
    // ... other cases
  }
}
```

2. **Update `PlacesService.js`:**
```javascript
const MOCK_PLACES = {
  restaurants: [
    {
      id: 'rest_1',
      name: 'Restaurant Name',
      type: 'restaurant',
      // ... other properties
    }
  ],
  // ... other types
};
```

3. **Update mock data initialization:**
```javascript
const allPlaces = [
  ...MOCK_PLACES.malls,
  ...MOCK_PLACES.gas_stations,
  ...MOCK_PLACES.charging_stations,
  ...MOCK_PLACES.restaurants, // Add this
];
```

## Adding Features

### 1. Save Favorite Places

**Create a new service:**
```bash
touch src/services/FavoritesService.js
```

**FavoritesService.js:**
```javascript
import * as SecureStore from 'expo-secure-store';

export class FavoritesService {
  async addFavorite(placeId) {
    const favorites = await this.getFavorites();
    favorites.push(placeId);
    await SecureStore.setItemAsync('favorites', JSON.stringify(favorites));
  }

  async removeFavorite(placeId) {
    const favorites = await this.getFavorites();
    const filtered = favorites.filter(id => id !== placeId);
    await SecureStore.setItemAsync('favorites', JSON.stringify(filtered));
  }

  async getFavorites() {
    const stored = await SecureStore.getItemAsync('favorites');
    return stored ? JSON.parse(stored) : [];
  }

  async isFavorite(placeId) {
    const favorites = await this.getFavorites();
    return favorites.includes(placeId);
  }
}

export const favoritesService = new FavoritesService();
```

**Update HomeViewModel.js:**
```javascript
export const useHomeViewModel = create((set, get) => ({
  // ... existing state
  favorites: [],

  addToFavorites: async (placeId) => {
    await favoritesService.addFavorite(placeId);
    const favorites = await favoritesService.getFavorites();
    set({ favorites });
  },

  removeFromFavorites: async (placeId) => {
    await favoritesService.removeFavorite(placeId);
    const favorites = await favoritesService.getFavorites();
    set({ favorites });
  },
}));
```

### 2. Add Push Notifications

Install Expo Notifications:
```bash
npm install expo-notifications
```

**Create NotificationService.js:**
```javascript
import * as Notifications from 'expo-notifications';

export class NotificationService {
  async registerForPushNotifications() {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      console.log('Notification permission not granted');
      return;
    }

    const token = await Notifications.getExpoPushTokenAsync();
    return token.data;
  }

  async sendNotification(title, body, data = {}) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data,
      },
      trigger: null, // Send immediately
    });
  }
}

export const notificationService = new NotificationService();
```

### 3. Add Place Reviews

**Create Review model:**
```javascript
export class Review {
  constructor(id, placeId, userId, rating, comment, timestamp) {
    this.id = id;
    this.placeId = placeId;
    this.userId = userId;
    this.rating = rating;
    this.comment = comment;
    this.timestamp = timestamp;
  }
}
```

**Create ReviewsService:**
```javascript
export class ReviewsService {
  async getReviews(placeId) {
    // Fetch from API
  }

  async addReview(review) {
    // Save to API
  }

  async deleteReview(reviewId) {
    // Delete from API
  }
}
```

### 4. Add User Profile Screen

**Create ProfileScreen.jsx:**
```javascript
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAuthViewModel } from '../viewModels/AuthViewModel';

const ProfileScreen = () => {
  const { user, logout } = useAuthViewModel();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.userInfo}>{user?.name}</Text>
      <Text style={styles.userInfo}>{user?.email}</Text>

      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  userInfo: {
    fontSize: 16,
    marginBottom: 10,
  },
  logoutButton: {
    backgroundColor: '#FF3B30',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  logoutText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default ProfileScreen;
```

**Update App.jsx to use Tab Navigation:**
```javascript
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

// In the Home section:
<Tab.Navigator>
  <Tab.Screen name="Map" component={HomeScreen} />
  <Tab.Screen name="Profile" component={ProfileScreen} />
</Tab.Navigator>
```

### 5. Add Search Places Feature

Already implemented! To enhance it:

**In HomeViewModel.js, add advanced search:**
```javascript
advancedSearch: (filters) => {
  let results = placesService.places;

  if (filters.name) {
    results = results.filter(p => 
      p.name.toLowerCase().includes(filters.name.toLowerCase())
    );
  }

  if (filters.maxDistance) {
    results = results.filter(p => p.distance <= filters.maxDistance);
  }

  if (filters.minRating) {
    results = results.filter(p => p.rating >= filters.minRating);
  }

  set({ filteredPlaces: results });
},
```

## Connecting to Real Backend

### 1. Replace Mock Places with API Call

**Update PlacesService.js:**
```javascript
async findNearbyPlaces(currentLocation, radiusKm = 5) {
  try {
    // Replace mock data with API call
    const response = await axios.post(
      'https://your-api.com/api/places/nearby',
      {
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
        radius: radiusKm,
      },
      {
        headers: {
          Authorization: `Bearer ${sessionToken}`,
        },
      }
    );

    // Process response and convert to Place objects
    const placesWithDistance = response.data.places.map(placeData => {
      const place = new Place(...);
      // Calculate distance
      return place;
    });

    this.places = placesWithDistance;
    return placesWithDistance;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}
```

### 2. Backend API Requirements

Your backend should provide endpoints:

```
POST /api/auth/google-signin
- Body: { idToken, accessToken }
- Response: { user, sessionToken }

POST /api/auth/send-otp
- Body: { phoneNumber }
- Response: { success }

POST /api/auth/verify-otp
- Body: { phoneNumber, otpCode }
- Response: { user, sessionToken }

POST /api/places/nearby
- Body: { latitude, longitude, radius }
- Response: { places: [...] }

GET /api/places/:id
- Response: { place }
```

### 3. Update AuthService for Backend

```javascript
async handleGoogleSignIn(idToken, accessToken) {
  try {
    // Call backend to verify and create session
    const response = await axios.post('YOUR_API/auth/google-signin', {
      idToken,
      accessToken,
    });

    const user = User.fromJSON(response.data.user);
    user.sessionToken = response.data.sessionToken;

    await this.saveUserToSecureStorage(user);
    this.user = user;
    return user;
  } catch (error) {
    throw error;
  }
}
```

## Testing & Debugging

### Unit Testing (Jest)

Install testing libraries:
```bash
npm install --save-dev jest @testing-library/react-native
```

**Example test for Place model:**
```javascript
// __tests__/Place.test.js
import { Place } from '../src/models/Place';

describe('Place Model', () => {
  test('should create place instance', () => {
    const place = new Place(
      '1',
      'Test Mall',
      'mall',
      40.7128,
      -74.006,
      'Test Address',
      2.5,
      4.5,
      'image.jpg'
    );

    expect(place.name).toBe('Test Mall');
    expect(place.type).toBe('mall');
  });

  test('should calculate distance correctly', () => {
    // Test distance calculation
  });
});
```

### Integration Testing

Test the full flow using Detox:
```bash
npm install --save-dev detox-cli
```

## Performance Optimization

### 1. Memoize Components
```javascript
import { memo } from 'react';

const PlaceItem = memo(({ place, onPress }) => {
  // Component code
});
```

### 2. Optimize FlatList
```javascript
<FlatList
  data={places}
  keyExtractor={item => item.id}
  maxToRenderPerBatch={10}
  updateCellsBatchingPeriod={50}
  removeClippedSubviews={true}
/>
```

### 3. Use React.lazy for Code Splitting
```javascript
const ProfileScreen = lazy(() => import('./ProfileScreen'));
```

## Building for Production

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

Follow the prompts and wait for builds to complete.

## More Resources

- [Expo Guides](https://docs.expo.dev/guides/)
- [React Native Community Packages](https://reactnative.directory/)
- [Firebase for Mobile](https://firebase.google.com/docs/guides)
- [Open Geolocation APIs](https://nominatim.org/)

---

Start with small features and gradually expand the app! 🚀
