# Deployment Guide for SagaHealth Brokerage App

This guide covers different deployment options for your Expo React Native app.

## Prerequisites

1. **Expo Account**: Sign up at [expo.dev](https://expo.dev)
2. **EAS CLI**: Install globally with `npm install -g eas-cli`

## Deployment Options

### Option 1: Development/Testing with Expo Go (Current)

You're already using this for development. No deployment needed - just share the QR code.

```bash
npm start
```

**Limitations:**
- Requires Expo Go app to run
- Not for production use
- Limited to Expo SDK features

---

### Option 2: Standalone Build for Testing (EAS Build)

Create standalone `.apk` (Android) or `.ipa` (iOS) files for testing.

#### Setup:

1. **Install EAS CLI:**
```bash
npm install -g eas-cli
```

2. **Login to Expo:**
```bash
eas login
```

3. **Configure the project:**
```bash
eas build:configure
```

4. **Build for Android (APK for testing):**
```bash
eas build -p android --profile preview
```

5. **Build for iOS (simulator):**
```bash
eas build -p ios --profile preview
```

The build will be available at `expo.dev` under your project's builds section.

---

### Option 3: Production Build & App Store Deployment

Deploy to Apple App Store and Google Play Store.

#### Step 1: Configure app.json

Update your `app.json` with bundle identifiers and package names:

```json
{
  "expo": {
    "name": "SagaHealth Brokerage",
    "slug": "sagahealth-brokerage",
    "version": "1.0.0",
    "ios": {
      "bundleIdentifier": "com.sagahealth.brokerage",
      "buildNumber": "1"
    },
    "android": {
      "package": "com.sagahealth.brokerage",
      "versionCode": 1
    }
  }
}
```

#### Step 2: Build for Production

**iOS:**
```bash
eas build -p ios --profile production
```

**Android:**
```bash
eas build -p android --profile production
```

#### Step 3: Submit to App Stores

**iOS App Store:**
- Requires Apple Developer account ($99/year)
- Submit with: `eas submit -p ios`
- Or manually upload via App Store Connect

**Google Play Store:**
- Requires Google Play Developer account ($25 one-time)
- Submit with: `eas submit -p android`
- Or manually upload via Google Play Console

---

### Option 4: Web Deployment

Deploy as a web app:

```bash
npm run web
```

Then build for production:
```bash
npx expo export:web
```

Deploy the `web-build` folder to:
- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop the folder
- **GitHub Pages**: Push to gh-pages branch
- **Any static host**: Upload the folder contents

---

### Option 5: Over-the-Air Updates (OTA)

Update your app without new app store releases:

1. **Install expo-updates:**
```bash
npx expo install expo-updates
```

2. **Publish updates:**
```bash
eas update --branch production --message "Bug fixes"
```

---

## Quick Start Commands

```bash
# 1. Install EAS CLI globally
npm install -g eas-cli

# 2. Login to Expo
eas login

# 3. Configure project
eas build:configure

# 4. Build for Android (preview/test)
eas build -p android --profile preview

# 5. Build for iOS (preview/test)
eas build -p ios --profile preview

# 6. Build for production
eas build -p android --profile production
eas build -p ios --profile production

# 7. Submit to stores
eas submit -p android
eas submit -p ios
```

## EAS Build Profiles

You'll configure these in `eas.json` (created by `eas build:configure`):

- **preview**: For testing, generates APK/IPA files
- **production**: For app store submission
- **development**: For development builds with debugging

## App Store Requirements

### iOS App Store:
- Apple Developer account ($99/year)
- App Store Connect account
- App icons (1024x1024)
- Screenshots (various sizes)
- Privacy policy URL
- App description and metadata

### Google Play Store:
- Google Play Developer account ($25 one-time)
- App icon (512x512)
- Screenshots
- Feature graphic
- Privacy policy URL
- Content rating questionnaire

## Recommended Deployment Flow

1. **Test Locally**: Use Expo Go for development
2. **Test Build**: Create preview builds for beta testers
3. **Production Build**: Build for app stores
4. **Submit**: Submit to Apple/Google
5. **Update**: Use OTA updates for bug fixes

## Resources

- [EAS Build Documentation](https://docs.expo.dev/build/introduction/)
- [EAS Submit Documentation](https://docs.expo.dev/submit/introduction/)
- [Expo Deployment Guide](https://docs.expo.dev/distribution/introduction/)

