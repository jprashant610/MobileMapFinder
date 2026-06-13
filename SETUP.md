# Setup Guide - PlaceFinder Mobile App

## Prerequisites

Make sure you have the following installed:
- **Node.js** v14 or higher ([Download](https://nodejs.org/))
- **npm** or **yarn** (comes with Node.js)
- **Expo CLI** (install globally: `npm install -g expo-cli`)

For running on actual devices:
- **iOS**: Xcode (Mac only) or Expo Go app
- **Android**: Android Studio or Expo Go app

## Step-by-Step Setup

### 1. Navigate to Project Directory
```bash
cd /workspaces/MobileMapFinder
```

### 2. Install Dependencies
```bash
npm install
```

This will install all required packages:
- React Native & Expo
- Navigation libraries
- Maps library
- Location services
- State management (Zustand)
- HTTP client (Axios)
- And more...

### 3. Configure Google OAuth

**Important**: This step is required for Google Sign-In to work.

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth 2.0 credentials:
   - For **Expo development**: Web Application
   - Note the Client ID
5. For Android:
   - Get your Android certificate SHA-1 from: 
   ```bash
   keytool -list -v -keystore ~/.android/debug.keystore
   ```
   - Add to OAuth credentials as Android app

6. Update your Google Client ID in two places:
   - `src/views/screens/LoginScreen.jsx` (line 5)
   - `src/services/AuthService.js` (line 3)

Replace:
```javascript
const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';
```

With your actual Client ID.

### 4. Start the Development Server

```bash
npm start
```

Or using Expo CLI:
```bash
expo start
```

You should see output like:
```
 ┌─────────────────────────────────────────────┐
 │                                             │
 │   Expo is ready to load your app.          │
 │                                             │
 │   ➜  Scan the QR code above with Expo Go   │
 │   ➜  Press a for Android                   │
 │   ➜  Press i for iOS simulator             │
 │   ➜  Press w for web                       │
 │                                             │
 └─────────────────────────────────────────────┘
```

### 5. Run on Device/Emulator

#### Using Expo Go (Easiest - No setup required!)

**iOS:**
- Install Expo Go from App Store
- Scan QR code with Camera app
- App opens in Expo Go

**Android:**
- Install Expo Go from Google Play Store
- Scan QR code with Expo Go app
- App opens

#### Using Android Emulator

1. Open Android Studio
2. Create/start an Android Virtual Device
3. In terminal, press `a`
4. App will install and run on emulator

#### Using iOS Simulator (Mac only)

1. Ensure Xcode is installed
2. In terminal, press `i`
3. iOS simulator opens and app runs

## Granting Permissions

### iOS Permissions

When first launched, the app will request:
- **Location Services** - Tap "Allow While Using App" or "Allow Always"
- **Camera** (optional for future features)

### Android Permissions

When first launched, the app will request:
- **Location** - Tap "Allow"
- **Camera** (optional for future features)

## Testing the App

### Login Features

#### Google Sign-In
1. Tap "Sign in with Google"
2. Google login popup appears
3. Sign in with your Google account
4. App navigates to home screen

#### Phone OTP
1. Enter a phone number (e.g., +1234567890)
2. Tap "Send OTP"
3. In development mode, OTP will be logged in console
4. Enter the OTP code
5. Tap "Verify OTP"
6. App navigates to home screen

**Test OTP Codes:**
- Use any 6-digit number in development
- Actual SMS won't be sent (mock implementation)

### Map Features

1. Allow location permission
2. Your location appears as blue marker on map
3. Nearby places show as colored markers:
   - 🏬 Red - Malls
   - ⛽ Teal - Gas Stations
   - 🔌 Blue - Charging Stations

4. Select search radius: 2km, 5km, 10km, 20km
5. Filter by category using buttons
6. Tap any place marker for details
7. Scroll through places list

## Folder Structure

```
MobileMapFinder/
├── src/
│   ├── models/
│   │   ├── User.js
│   │   ├── Place.js
│   │   └── Location.js
│   ├── services/
│   │   ├── AuthService.js
│   │   ├── LocationService.js
│   │   └── PlacesService.js
│   ├── viewModels/
│   │   ├── AuthViewModel.js
│   │   └── HomeViewModel.js
│   ├── views/screens/
│   │   ├── LoginScreen.jsx
│   │   └── HomeScreen.jsx
│   ├── constants/
│   ├── utils/
│   └── index.jsx
├── App.jsx
├── app.json
├── package.json
├── ARCHITECTURE.md
├── SETUP.md
└── README.md
```

## Common Issues & Solutions

### Issue: "Cannot find module" errors

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Location always shows as "null"

**Solution:**
- Check location permissions granted
- On simulator, set a mock location (emulator settings)
- On real device, ensure location services are ON

### Issue: Google Sign-In not working

**Solution:**
- Verify GOOGLE_CLIENT_ID is correct
- Check Client ID matches your Google OAuth credentials
- For Android, ensure certificate SHA-1 is registered
- Restart the app

### Issue: Maps not displaying

**Solution:**
- Ensure `react-native-maps` is installed: `npm install react-native-maps`
- Location permission must be granted
- Try restarting the development server

### Issue: "Timeout: no remote debugger"

**Solution:**
- This usually happens on slower connections
- Restart the server: `npm start`
- Try connecting from different network

## Environment Variables

For production, you might want to use environment variables:

Create a `.env` file:
```
GOOGLE_CLIENT_ID=your_client_id_here
BACKEND_API_URL=https://api.yourserver.com
```

Then update imports to read from `.env` instead of hardcoded values.

## Development Tips

1. **Use React Native Debugger** for debugging:
   ```bash
   npm install --save-dev react-native-debugger
   ```

2. **Hot Reload**: Changes save automatically
3. **Fast Refresh**: Press `r` in terminal to reload app
4. **Clear Cache**: Press `c` in terminal

## Next Steps

1. **Replace Mock Data**: Update `PlacesService.js` to use real API
2. **Customize Colors**: Edit color values in component StyleSheets
3. **Add Features**: 
   - Reviews & ratings system
   - Save favorite places
   - Share locations
   - Notifications
4. **Build for Production**: Use `expo build:ios` or `expo build:android`

## Useful Commands

```bash
# Start development server
npm start

# Clear cache and restart
npm start --clear

# Run tests (if added)
npm test

# Install specific package
npm install package-name

# Update all packages
npm update

# Build for iOS
expo build:ios

# Build for Android
expo build:android

# Eject from Expo (warning: can't undo!)
expo eject
```

## Documentation

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation Docs](https://reactnavigation.org/)
- [Zustand Docs](https://github.com/pmndrs/zustand)

## Support

For issues or questions:
1. Check TROUBLESHOOTING.md
2. Review the ARCHITECTURE.md for design details
3. Check relevant library documentation

---

Happy coding! 🚀
