# 🗺️ PlaceFinder - Mobile App

A beautiful, cross-platform mobile application built with **React Native** and **Expo** using **MVVM Architecture**. Find nearby places like malls, gas stations, and EV charging stations using real-time location services.

## ✨ Features

### 🔐 Authentication
- **Google Sign-In** - OAuth 2.0 authentication
- **Phone Number OTP** - SMS-based verification
- **Secure Token Storage** - Using Expo Secure Store

### 📍 Location & Maps
- **Real-time GPS Tracking** - Continuous location updates
- **Interactive Map View** - Full-screen map with markers
- **Search Radius Control** - 2km, 5km, 10km, 20km radius selection
- **Color-coded Markers** - Different colors for different place types

### 🔍 Place Discovery
- **Nearby Places Finder** - Discover places within selected radius
- **Category Filtering** - Filter by place type
- **Sorting Options** - Sort by distance or rating
- **Search Functionality** - Find places by name/address
- **Place Details** - Detailed information with ratings and directions

### 📊 Statistics
- **Real-time Stats** - Total places, counts by category, average distance
- **Visual Dashboard** - Quick stats overview

## 📱 Supported Platforms

- **iOS** 13+ (iPhone, iPad)
- **Android** 5.0+ (phones and tablets)

## 🏗️ Architecture

Built with **MVVM (Model-View-ViewModel)** pattern for clean, maintainable code:

```
Views (UI) ← → ViewModels (State) ← → Services (Logic) ← → Models (Data)
```

### Key Components

| Layer | Purpose | Examples |
|-------|---------|----------|
| **Models** | Data structures | User, Place, Location |
| **Services** | Business logic | AuthService, LocationService, PlacesService |
| **ViewModels** | State management | AuthViewModel, HomeViewModel (Zustand) |
| **Views** | UI Components | LoginScreen, HomeScreen |

## 🚀 Quick Start

### Prerequisites
- Node.js v14+
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Installation

1. **Navigate to project**
   ```bash
   cd /workspaces/MobileMapFinder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Google OAuth**
   - Get your Google Client ID from [Google Cloud Console](https://console.cloud.google.com/)
   - Update `GOOGLE_CLIENT_ID` in `src/views/screens/LoginScreen.jsx`

4. **Start the app**
   ```bash
   npm start
   ```

5. **Run on device**
   - **iOS**: Press `i` or scan QR code with Camera
   - **Android**: Press `a` or scan QR code with Expo Go app

## 📚 Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Detailed MVVM architecture explanation
- **[SETUP.md](./SETUP.md)** - Complete setup and installation guide
- **[CUSTOMIZATION.md](./CUSTOMIZATION.md)** - How to extend and customize the app

## 📦 Tech Stack

### Core
- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform for React Native

### Navigation
- `@react-navigation/native` - Navigation library
- `@react-navigation/native-stack` - Stack navigation

### State Management
- `zustand` - Lightweight state management

### Location & Maps
- `expo-location` - Location services
- `react-native-maps` - Interactive maps

### Authentication
- `expo-auth-session` - OAuth/OIDC support
- `expo-secure-store` - Secure credential storage

### HTTP & Utils
- `axios` - HTTP client

## 🎯 Key Features Explained

### Google Sign-In
```javascript
// Users can sign in with their Google account
// Authentication flow:
// 1. User taps "Sign in with Google"
// 2. Google OAuth popup appears
// 3. User grants permission
// 4. Token is verified and user object created
// 5. Navigation to home screen
```

### Phone OTP Authentication
```javascript
// Users can sign in with phone number
// Authentication flow:
// 1. User enters phone number
// 2. Tap "Send OTP"
// 3. OTP code is sent (mock in dev)
// 4. User enters OTP code
// 5. Code is verified
// 6. User session created
```

### Map & Location Features
```javascript
// Real-time location tracking with map display
// Features:
// - User location shown as blue marker
// - Nearby places shown as colored markers
// - Search radius can be adjusted
// - Click markers for place details
// - Filter by category or search by name
// - Sort by distance or rating
```

## 🎨 UI/UX Design

- **Modern Blue Theme** - Primary color: #007AFF
- **Intuitive Navigation** - Simple login → home flow
- **Responsive Layout** - Works on all device sizes
- **Smooth Animations** - Fluid user experience
- **Accessibility** - Clear labels and touch targets

## 🔐 Security Features

- **Secure Token Storage** - Tokens stored in device secure storage
- **OAuth 2.0** - Industry-standard authentication
- **Permission Handling** - Proper location permission requests
- **Session Management** - Automatic logout on token expiration

## 📞 Testing

### Mock Data
- App includes mock places for testing without backend
- Mock OTP verification for testing phone login

### Test Scenarios
1. **Google Sign-In**: Tap button and follow OAuth flow
2. **Phone OTP**: Enter any phone number, use test OTP
3. **Map**: Grant location permission to see your location
4. **Places**: View different place types and filtering

## 🚀 Building for Production

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

## 📖 Project Structure

```
MobileMapFinder/
├── src/
│   ├── models/              # Data models
│   │   ├── User.js
│   │   ├── Place.js
│   │   └── Location.js
│   ├── services/            # Business logic
│   │   ├── AuthService.js
│   │   ├── LocationService.js
│   │   └── PlacesService.js
│   ├── viewModels/          # State management
│   │   ├── AuthViewModel.js
│   │   └── HomeViewModel.js
│   ├── views/screens/       # UI screens
│   │   ├── LoginScreen.jsx
│   │   └── HomeScreen.jsx
│   └── constants/
├── App.jsx                  # Main app entry
├── app.json                 # Expo configuration
├── package.json
├── ARCHITECTURE.md          # Architecture guide
├── SETUP.md                # Setup instructions
└── CUSTOMIZATION.md        # Extension guide
```

## 🛠️ Customization

The app is fully customizable:

- **Change Colors** - Update StyleSheet definitions
- **Add Place Types** - Extend place categories
- **Connect to Backend** - Replace mock services with API calls
- **Add Features** - Favorites, reviews, notifications, etc.

See [CUSTOMIZATION.md](./CUSTOMIZATION.md) for detailed guides.

## 🐛 Troubleshooting

**Location not working?**
- Grant location permission (iOS: Settings → Privacy → Location)
- Enable location services on device

**Google Sign-In not working?**
- Verify GOOGLE_CLIENT_ID is correct
- Check app is registered in Google Cloud Console

**Maps not showing?**
- Ensure location permission is granted
- Check `react-native-maps` is installed

See [SETUP.md](./SETUP.md) for more troubleshooting tips.

## 📚 Learning Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [MVVM Pattern](https://en.wikipedia.org/wiki/Model%E2%80%93view%E2%80%93viewmodel)

## 🤝 Contributing

Feel free to fork, modify, and submit pull requests!

## 📄 License

MIT License - Feel free to use this project for personal or commercial use.

## 🎓 Learning Outcomes

Building this app teaches you:

✅ Cross-platform mobile development with React Native  
✅ MVVM architectural pattern  
✅ Real-time location services  
✅ OAuth 2.0 authentication  
✅ Map integration and visualization  
✅ State management with Zustand  
✅ Secure credential storage  
✅ Mobile UI/UX best practices  
✅ API integration patterns  
✅ Permission handling  

## 🚀 Next Steps

1. **Setup**: Follow [SETUP.md](./SETUP.md) for installation
2. **Learn**: Read [ARCHITECTURE.md](./ARCHITECTURE.md) to understand the design
3. **Customize**: Check [CUSTOMIZATION.md](./CUSTOMIZATION.md) to add features
4. **Deploy**: Build and publish to App Store / Google Play

---

Built with ❤️ using React Native, Expo, and MVVM Architecture
