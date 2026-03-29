# 🔥 Complete Firebase Setup Guide for Eco Fill

## Step 1: Create a Firebase Project

1. Go to **[Firebase Console](https://firebase.google.com/)**
2. Click **"Get Started"**
3. Click **"Create a project"**
4. Enter project name: `eco-fill` (or your preferred name)
5. Disable Google Analytics (optional)
6. Click **"Create project"**
7. Wait for project to be ready (~1 minute)

---

## Step 2: Enable Firestore Database

1. In Firebase Console, go to **"Build"** → **"Firestore Database"**
2. Click **"Create database"**
3. Choose region closest to you
4. Start in **"Production mode"**
5. Click **"Create"**

Your Firestore database is now ready!

---

## Step 3: Enable Authentication

1. In Firebase Console, go to **"Build"** → **"Authentication"**
2. Click **"Get started"**
3. Go to **"Sign-in method"** tab
4. Enable **"Email/Password"**
5. Click **"Save"**

---

## Step 4: Get Firebase Credentials

### For Node.js Backend (Your Server)

1. In Firebase Console, go to **"Project Settings"** (⚙️ gear icon)
2. Click **"Service Accounts"** tab
3. Language: **"Node.js"**
4. Click **"Generate New Private Key"**
5. A JSON file will download: `{projectName}-firebase-adminsdk-xxxxx.json`
6. **IMPORTANT:** Keep this file safe! Add to `.gitignore`

---

## Step 5: Configure Your App

### 5A. Copy Firebase Credentials

1. Open downloaded JSON file with text editor
2. Copy these values from the JSON:
   - `project_id`
   - `private_key` (entire private key including `-----BEGIN` and `-----END`)
   - `client_email`

### 5B. Update `.env` File

Edit `c:\Users\rudra\OneDrive\Desktop\Ec0fill\.env`:

```env
# Enable Firebase
USE_FIREBASE=true

# Firebase Credentials (from JSON file)
FIREBASE_PROJECT_ID=your-project-id-here
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQE...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxx@eco-fill-xxxxx.iam.gserviceaccount.com

# Keep existing settings
JWT_SECRET=ecofill_super_secret_key_2026
PORT=5000
NODE_ENV=development
```

**⚠️ IMPORTANT:**
- For `FIREBASE_PRIVATE_KEY`, replace actual newlines with `\n`
- Example: `"-----BEGIN PRIVATE KEY-----\nMIIEv...\n-----END PRIVATE KEY-----\n"`
- Keep quotes around the key

---

## Step 6: Install Firebase Package

Run in your terminal:

```powershell
npm install firebase-admin
```

---

## Step 7: Set Firestore Security Rules

In Firebase Console → Firestore Database → Rules

Replace with:

```java
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth == null; // Allow signup
    }
    
    // Stations collection
    match /stations/{stationId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Products collection
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Transactions collection
    match /transactions/{transactionId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    // Brands collection
    match /brands/{brandId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

Click **"Publish"**

---

## Step 8: Test Firebase Connection

1. Start your server:
```powershell
npm run dev
```

2. Check console output:
   - If Firebase is working: `✅ Firebase configured successfully`
   - If there's an issue: Check `.env` values are correct

---

## Step 9: Create Firestore Collections

The first time data is written, collections are created automatically. Or manually create:

### Collections to Create:

1. **users**
   - Document ID: auto-generated
   - Fields: name, email, password, phone, role, totalRefills, totalSpent, plasticSaved, createdAt

2. **stations**
   - name, location, operator_id, isApproved, totalSales, totalRefills

3. **products**
   - name, brand_id, station_id, price_per_ml, stock_ml, category, isAvailable

4. **transactions**
   - user_id, station_id, product_id, quantity_ml, price, status, createdAt

5. **brands**
   - name, description, category, isApproved

---

## Step 10: Use Firebase in Your Code

### Option 1: Auto-Detection (Recommended)

The app automatically detects Firebase and uses it if `USE_FIREBASE=true` in `.env`

### Option 2: Force MongoDB Only

Set in `.env`:
```
USE_FIREBASE=false
```

The app will use MongoDB instead.

### Option 3: Hybrid (Mix Both)

MongoDB for existing data, Firebase for new features. Both work together!

---

## Testing Firebase Setup

### Test Login/Signup:

1. Go to http://localhost:5000
2. Sign up with new account
3. Check Firestore Console:
   - Go to **"Firestore Database"**
   - You should see data in **"users"** collection
4. Log in again
5. Verify authentication works

---

## Troubleshooting

### Issue: Firebase not working

**Check:**
1. Is `USE_FIREBASE=true` in `.env`?
2. Are credentials correct in `.env`?
3. Is Firestore database created?
4. Check server console for error messages

### Issue: "FIREBASE_PRIVATE_KEY not valid"

**Fix:**
- In `.env`, replace newlines with `\n`
- Wrap the key in quotes
- Example:
```
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nxxxxx\n-----END PRIVATE KEY-----\n"
```

### Issue: Firestore permission denied

**Check:**
- Are security rules published?
- Is Firestore in Production mode?
- Update rules in Firebase Console

### Issue: Data not saving

1. Check Firestore rules allow writes
2. Verify user is authenticated
3. Check browser console for errors
4. Check server logs

---

## Firebase vs MongoDB Comparison

| Feature | Firestore | MongoDB |
|---------|-----------|----------|
| Real-time sync | ✅ Yes | ❌ No |
| Authentication | ✅ Built-in | ❌ Custom |
| File storage | ✅ Firebase Storage | ❌ Need S3 |
| Scalability | ✅ Auto-scaling | ✅ Manual |
| Cost | 💰 Pay per read/write | 💰 Monthly |
| Learning curve | 📚 Medium | 📚 Easy |

---

## Next Steps

1. **Add Firebase Storage** (for image uploads)
   - In Firebase Console → Storage
   - Create Storage bucket
   - Use `admin.storage()` in code

2. **Use Firebase Auth UI** (optional)
   - Better login/signup experience
   - Social login support

3. **Real-time Updates** (Firestore feature)
   - Listen to document changes
   - Auto-sync across devices

4. **Backup Data**
   - In Firestore → Export
   - Download backup regularly

---

## Firebase Free Tier Limits

- **Read**: 50,000/day
- **Write**: 20,000/day
- **Delete**: 20,000/day
- **Storage**: 1 GB
- **Users**: Unlimited

Plenty for development and small-scale production!

---

## Resources

- [Firebase Console](https://firebase.google.com/)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)
- [Security Rules](https://firebase.google.com/docs/firestore/security/start)

---

**Done!** Your app now has Firebase integrated. 🔥

Started with MongoDB? You can still use it alongside Firebase for hybrid approach!
