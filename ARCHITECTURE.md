# PlaceFinder - Mobile App with MVVM Architecture

A cross-platform mobile application built with **React Native** and **Expo** that helps users find nearby places (malls, gas stations, charging stations) using map-based location services.

## 🎯 Features

### Authentication
- **Google Sign-In** - OAuth 2.0 authentication with Google
- **Phone Number OTP** - SMS-based one-time password authentication

### Map & Location
- **Real-time Location Tracking** - Continuous GPS tracking of user location
- **Interactive Maps** - Full-screen map view with place markers
- **Search Radius Selection** - Filter places by 2km, 5km, 10km, or 20km
- **Location-based Markers** - Color-coded markers for different place types

### Place Discovery
- **Nearby Places Finder** - Discovers malls, gas stations, and charging stations within selected radius
- **Category Filtering** - Filter by place type
- **Distance Calculation** - Shows distance from user location
- **Rating System** - View ratings for each place
- **Place Details Modal** - Detailed information for each place
- **Get Directions** - Navigate to selected places

### Statistics
- **Real-time Statistics** - Total places found, count by category, average distance
- **Dynamic Sorting** - Sort by distance or rating

## 📱 Platforms

- **iOS** 13+
- **Android** 5.0+

## 🏗️ MVVM Architecture

The app follows the **Model-View-ViewModel (MVVM)** pattern with clear separation of concerns:

### Folder Structure
```
src/
├── models/                    # Data Models
│   ├── User.js               # User model with auth info
│   ├── Place.js              # Place model with location data
│   └── Location.js           # Location model with GPS data
│
├── services/                  # Business Logic & API Calls
│   ├── AuthService.js        # Authentication logic
│   ├── LocationService.js    # Location tracking logic
│   └── PlacesService.js      # Places discovery logic
│
├── viewModels/               # State Management (Zustand)
│   ├── AuthViewModel.js      # Auth state & actions
│   └── HomeViewModel.js      # Home screen state & actions
│
├── views/
│   └── screens/              # UI Components
│       ├── LoginScreen.jsx   # Login UI
│       └── HomeScreen.jsx    # Map & Places UI
│
├── constants/                # Constants & configs
└── utils/                    # Utility functions
```

### Architecture Flow

```
┌─────────────────────────────────────────────────┐
│              UI Layer (Views)                    │
│   LoginScreen.jsx   |   HomeScreen.jsx         │
│                                                 │
└────────────────┬────────────────────────────────┘
                 │
                 ↓ (binds to)
┌─────────────────────────────────────────────────┐
│       State Management (ViewModels)             │
│   AuthViewModel (Zustand)                       │
│   HomeViewModel (Zustand)                       │
│                                                 │
└────────────────┬────────────────────────────────┘
                 │
                 ↓ (calls)
┌─────────────────────────────────────────────────┐
│     Business Logic (Services)                   │
│   AuthService          LocationService         │
│   PlacesService                                │
│                                                 │
└────────────────┬────────────────────────────────┘
                 │
                 ↓ (manipulates)
┌─────────────────────────────────────────────────┐
│           Data Models                           │
│   User  |  Place  |  Location                  │
│                                                 │
└─────────────────────────────────────────────────┘
```

### Component Responsibilities

#### **Models** (Data Layer)
- **User.js**: Represents authenticated user
- **Place.js**: Represents a place with location, type, rating
- **Location.js**: Represents GPS coordinates and metadata

#### **Services** (Business Logic)
- **AuthService**: 
  - Google OAuth sign-in/out
  - Phone OTP generation and verification
  - Secure token storage
  - Session management

- **LocationService**: 
  - Permission handling
  - Real-time GPS tracking
  - Location subscription system
  - Address reverse geocoding

- **PlacesService**: 
  - Find nearby places
  - Filter by category
  - Sort by distance/rating
  - Search functionality

#### **ViewModels** (State Management)
- **AuthViewModel**: 
  - Manages authentication state
  - Handles login/logout flow
  - Error handling

- **HomeViewModel**: 
  - Manages map and places state
  - Location initialization
  - Places filtering and sorting
  - Real-time updates via subscriptions

#### **Views** (UI Layer)
- **LoginScreen**: 
  - Google Sign-In button
  - Phone number input with OTP verification
  - Error handling and loading states

- **HomeScreen**: 
  - Interactive map with markers
  - Category filters
  - Places list
  - Place details modal
  - Statistics display

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Installation

1. **Clone the repository** (if using git)
   ```bash
   cd /workspaces/MobileMapFinder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Google OAuth**
   - Create a project on [Google Cloud Console](https://console.cloud.google.com)
   - Create OAuth 2.0 credentials
   - Update `GOOGLE_CLIENT_ID` in `src/views/screens/LoginScreen.jsx` and `AuthService.js`

4. **Start the app**
   ```bash
   npm start
   # or
   expo start
   ```

5. **Run on device/emulator**
   - **iOS**: Press `i` in terminal or scan QR code with Camera app
   - **Android**: Press `a` in terminal or scan QR code with Expo Go app

## 📚 Key Libraries

### Navigation
- `@react-navigation/native` - Navigation library
- `@react-navigation/native-stack` - Stack navigation

### Location & Maps
- `expo-location` - Location services
- `react-native-maps` - Map visualization

### Authentication
- `expo-auth-session` - OAuth/OIDC support
- `expo-secure-store` - Secure credential storage

### State Management
- `zustand` - Lightweight state management

### HTTP Requests
- `axios` - HTTP client

## 🔐 Authentication Flow

### Google Sign-In Flow
```
User clicks "Sign in with Google"
    ↓
Google OAuth popup
    ↓
User grants permission
    ↓
Token received & decoded
    ↓
User object created & stored securely
    ↓
Navigation to Home screen
```

### Phone OTP Flow
```
User enters phone number
    ↓
Click "Send OTP"
    ↓
OTP generated & stored
    ↓
User receives OTP
    ↓
User enters OTP
    ↓
OTP verified
    ↓
User object created & stored
    ↓
Navigation to Home screen
```

## 📍 Location & Places Flow

```
User navigates to Home screen
    ↓
Request location permission
    ↓
Get current location
    ↓
Start location tracking
    ↓
Find nearby places within selected radius
    ↓
Display places on map & list
    ↓
Filter/Search/Sort places
    ↓
User can view details & get directions
```

## 🎨 UI Customization

All colors, fonts, and spacing are defined in the `StyleSheet` objects in each component:

### Color Scheme
- Primary: `#007AFF` (Apple Blue)
- Accent: `#34C759` (Apple Green)
- Text: `#333` (Dark Gray)
- Background: `#f8f9fa` (Light Gray)

### Place Type Colors
- Malls: `#FF6B6B` (Red)
- Gas Stations: `#4ECDC4` (Teal)
- Charging Stations: `#45B7D1` (Blue)

## 🧪 Testing

### Simulate Locations (Development)
1. Use Expo Go to scan QR code
2. In Expo Go, you can simulate locations using the `expo-location` debugging

### Test Authentication
- **Google**: Use real Google account or test account
- **OTP**: Mock OTP: Enter any 6-digit code (default: `123456`)

## 📖 API Integration

### Current Implementation
- Uses **mock data** for places
- Demonstrates proper service architecture for easy replacement

### Replace with Real API
To use a real backend:

1. **Update PlacesService.js**:
   ```javascript
   async findNearbyPlaces(currentLocation, radiusKm) {
     const response = await axios.post('YOUR_API_URL/places/nearby', {
       latitude: currentLocation.latitude,
       longitude: currentLocation.longitude,
       radius: radiusKm
     });
     // Process response
   }
   ```

2. **Update AuthService.js**:
   - Verify tokens with your backend
   - Store session tokens properly

## 🐛 Troubleshooting

### Location Permission Denied
- **iOS**: Settings → Privacy → Location → PlaceFinder → Allow
- **Android**: Settings → Apps → PlaceFinder → Permissions → Location

### Google Sign-In Not Working
- Verify `GOOGLE_CLIENT_ID` is correct
- Ensure app is registered in Google Cloud Console
- Check signing certificate (Android)

### Maps Not Displaying
- Ensure `react-native-maps` is properly installed
- Check device location services are enabled

## 📦 Build for Production

### iOS
```bash
expo build:ios
# Follow the prompts
```

### Android
```bash
expo build:android
# Follow the prompts
```

## 📄 License
MIT License

## 👨‍💻 Architecture Benefits

- **Separation of Concerns**: Each layer has single responsibility
- **Testability**: Easy to test services independently
- **Reusability**: Services can be used across multiple views
- **Maintainability**: Clear structure makes code easier to update
- **Scalability**: Easy to add new features without affecting existing code
- **State Management**: Zustand keeps state simple and predictable

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Built with ❤️ using React Native, Expo, and MVVM Architecture**
