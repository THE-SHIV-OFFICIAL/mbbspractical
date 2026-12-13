# Beta Medical — 4K 3D/4D MBBS Atlas (1st to 4th Year)

## Files Included
- `index.html`: Self-contained 4K 3D/4D MBBS interactive web app (Three.js WebGL, Dark/Light theme, Gemini-style aurora search bar, `SHIV` watermark).
- `server.js`, `package.json`, `railway.json`, `Procfile`: Ready for 1-click Railway deployment.
- `previews/`: 4 high-resolution 4K medical preview PNGs.
- `android_webview/`: Android Studio WebView wrapper with Hardware Acceleration + WebGL enabled for compiling the **Beta Medical APK**.

## Deploy on Railway
1. Push this folder to GitHub or run `railway up` in this directory.
2. Railway automatically runs `node server.js` using `PORT`.

## Build Android APK
1. Open `android_webview` in Android Studio.
2. Update `BETA_MEDICAL_URL` in `MainActivity.java` to your Railway URL.
3. Click **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
