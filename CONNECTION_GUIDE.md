# How to Connect to Your Expo App

## Option 1: Using Expo Go App (Recommended)

1. **Install Expo Go** on your phone:
   - iOS: Download from App Store
   - Android: Download from Google Play Store

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Connect using one of these methods:**

   ### Method A: Scan QR Code (Same Network)
   - Make sure your phone and computer are on the **same Wi-Fi network**
   - Open the **Expo Go app** on your phone
   - In Expo Go, tap "Scan QR Code" (don't use your phone's camera app)
   - Point the Expo Go scanner at the QR code in your terminal

   ### Method B: Use Tunnel Mode (Different Networks)
   ```bash
   npm start -- --tunnel
   ```
   - This works even if your phone and computer are on different networks
   - Scan the QR code using the Expo Go app

   ### Method C: Type the URL Manually
   - In Expo Go, tap "Enter URL manually"
   - Type the URL shown in your terminal (usually starts with `exp://`)

## Option 2: Using iOS Simulator (Mac only)

```bash
npm run ios
```

This will open the app in the iOS Simulator if you have Xcode installed.

## Option 3: Using Android Emulator

```bash
npm run android
```

This will open the app in an Android emulator if you have Android Studio set up.

## Option 4: Using Web Browser

```bash
npm run web
```

Then open `http://localhost:19006` in your browser.

## Troubleshooting

### "No usable data found" Error
- **Don't use your phone's camera app** - only use the Expo Go app's built-in scanner
- Try tunnel mode: `npm start -- --tunnel`
- Make sure both devices are on the same Wi-Fi network (unless using tunnel mode)

### Connection Issues
- Restart the Expo dev server: Press `Ctrl+C` then run `npm start` again
- Clear Expo cache: `npx expo start -c`
- Try tunnel mode if on different networks

### App Won't Load
- Check the terminal for error messages
- Make sure all dependencies are installed: `npm install`
- Try clearing cache: `npx expo start -c`


