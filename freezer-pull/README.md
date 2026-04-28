# ❄️ Freezer Pull List

A real-time digital bakery freezer pull list for grocery store staff.  
Built with vanilla HTML/CSS/JS + Firebase Firestore for live sync across all devices.

---

## 📁 Files

| File | Purpose |
|------|---------|
| `index.html` | App shell, modals, layout |
| `styles.css` | All styles |
| `app.js` | All logic + Firebase sync |
| `firebase.json` | Firebase Hosting config |
| `firestore.rules` | Firestore security rules |
| `.github/workflows/deploy.yml` | Auto-deploy on push to main |

---

## 🔥 Step 1 — Set Up Firebase

1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Click **Add project** → give it a name (e.g. `freezer-pull`)
3. Disable Google Analytics (not needed) → **Create project**
4. In the left sidebar, click **Firestore Database**
5. Click **Create database** → choose **Start in test mode** → pick a region → **Done**
6. In the left sidebar, click **Project settings** (gear icon)
7. Scroll to **Your apps** → click the **</>** (Web) icon
8. Register the app (give it a nickname) → copy the `firebaseConfig` object

---

## ✏️ Step 2 — Add Your Firebase Config

Open `app.js` and replace the placeholder config at the top:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",              // ← paste your values here
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

---

## 🐙 Step 3 — Set Up GitHub

1. Go to [https://github.com](https://github.com) → **New repository**
2. Name it `freezer-pull` → set to **Private** → **Create repository**
3. On your computer, open a terminal in the project folder and run:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/freezer-pull.git
git push -u origin main
```

---

## 🚀 Step 4 — Deploy to Firebase Hosting

### Option A: Manual deploy (simplest)

Install Firebase CLI (only needed once):
```bash
npm install -g firebase-tools
```

Login and deploy:
```bash
firebase login
firebase init hosting   # select your project, set public dir to "."
firebase deploy
```

Your app will be live at: `https://YOUR_PROJECT_ID.web.app`

---

### Option B: Auto-deploy via GitHub Actions (recommended)

Every time you push to `main`, it deploys automatically.

1. In Firebase console → **Project Settings** → **Service accounts**
2. Click **Generate new private key** → download the JSON file
3. Go to your GitHub repo → **Settings** → **Secrets and variables** → **Actions**
4. Click **New repository secret**:
   - Name: `FIREBASE_SERVICE_ACCOUNT`
   - Value: paste the entire contents of the JSON file you downloaded
5. In `.github/workflows/deploy.yml`, replace `YOUR_PROJECT_ID` with your actual project ID
6. Push any change to `main` — GitHub will auto-deploy!

---

## 📱 Using the App

### Pull List (Evening)
- Enter how many of each item to pull in the **Pull Qty** column
- Tap **Enter** to jump to the next item (great on iPad)
- Tap **✓** (green) = item is in stock and has been pulled
- Tap **✗** (red) = item is out of stock / not available
- Tap **✎ Edit List** to add products, change par levels, or reorder
- Tap **↺ Reset Night** at the end to clear quantities/statuses for a fresh start

### Morning Dates
- Shows only green-ticked items from the night before
- Use-by date is automatically calculated from today's date + shelf life − 2 days
- Tap **📷 View** to see a product image (for new staff)
- Tap **✎ Edit Shelf Life** to update days or upload product images

---

## 💡 Tips

- Add the website to your iPad/iPhone home screen (Share → Add to Home Screen) for a native app feel
- All devices in the store see live updates instantly — no refresh needed
- Images are stored in Firestore as base64 — keep them under ~500KB each for best performance
