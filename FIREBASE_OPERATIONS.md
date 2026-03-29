# Firebase Operations Quick Reference

## Common Operations

### 1. Create a Document

**Firestore (via adapter):**
```javascript
const firebaseAdapter = require('../config/firebaseAdapter');

// With specific ID
await firebaseAdapter.createDocument('users', 'user123', {
  name: 'John Doe',
  email: 'john@example.com',
  role: 'customer'
});

// With auto-generated ID
await firebaseAdapter.addDocument('users', {
  name: 'Jane Doe',
  email: 'jane@example.com',
  role: 'operator'
});
```

**MongoDB (existing):**
```javascript
const User = require('../models/User');
await User.create({ name: 'John Doe', email: 'john@example.com' });
```

### 2. Read a Document

**Firestore:**
```javascript
const user = await firebaseAdapter.getDocument('users', 'user123');
// Returns: { id: 'user123', name: 'John Doe', ... }
```

**MongoDB:**
```javascript
const user = await User.findById('user123');
```

### 3. Query Documents

**Firestore:**
```javascript
// Find all users with email
const users = await firebaseAdapter.queryDocuments(
  'users',           // collection
  'email',           // field
  '==',              // operator
  'john@example.com' // value
);

// Operators: '==', '<', '<=', '>', '>=', '!=', 'array-contains', 'in'
```

**MongoDB:**
```javascript
const users = await User.find({ email: 'john@example.com' });
```

### 4. Update a Document

**Firestore:**
```javascript
await firebaseAdapter.updateDocument('users', 'user123', {
  name: 'John Updated',
  totalRefills: 5
});
```

**MongoDB:**
```javascript
await User.findByIdAndUpdate('user123', {
  name: 'John Updated',
  totalRefills: 5
});
```

### 5. Delete a Document

**Firestore:**
```javascript
await firebaseAdapter.deleteDocument('users', 'user123');
```

**MongoDB:**
```javascript
await User.findByIdAndDelete('user123');
```

### 6. Get All Documents

**Firestore:**
```javascript
const users = await firebaseAdapter.getAllDocuments('users');
// Returns: [{ id: 'xxx', name: 'John', ... }, ...]
```

**MongoDB:**
```javascript
const users = await User.find();
```

### 7. Batch Operations

**Firestore:**
```javascript
await firebaseAdapter.batchWrite([
  {
    type: 'set',
    collection: 'users',
    docId: 'user1',
    data: { name: 'John' }
  },
  {
    type: 'update',
    collection: 'stations',
    docId: 'station1',
    data: { totalSales: 500 }
  },
  {
    type: 'delete',
    collection: 'brands',
    docId: 'brand1'
  }
]);
```

**MongoDB:**
```javascript
// Can't batch like this, but can use bulkWrite
await User.bulkWrite([
  { insertOne: { document: { name: 'John' } } },
  { updateOne: { filter: { _id: 'user1' }, update: { $set: { name: 'Jane' } } } }
]);
```

---

## Migration from MongoDB to Firebase

### Step 1: Export MongoDB Data

```javascript
// exportData.js
const mongoose = require('mongoose');
const fs = require('fs');

mongoose.connect(process.env.MONGODB_URI);

async function exportData() {
  const User = require('./models/User');
  const users = await User.find();
  
  fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
  console.log('✅ Users exported to users.json');
}

exportData();
```

Run: `node exportData.js`

### Step 2: Import to Firestore

```javascript
// importToFirebase.js
const { addDocument } = require('./config/firebaseAdapter');
const fs = require('fs');

async function importData() {
  const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));
  
  for (const user of users) {
    await addDocument('users', {
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      totalRefills: user.totalRefills || 0,
      totalSpent: user.totalSpent || 0
    });
  }
  
  console.log(`✅ Imported ${users.length} users to Firestore`);
}

importData();
```

Run: `node importToFirebase.js`

### Step 3: Update Controllers

**Before (MongoDB):**
```javascript
const User = require('../models/User');

const user = await User.findOne({ email });
await User.updateOne({ _id: userId }, { totalRefills: 5 });
```

**After (Firestore):**
```javascript
const { queryDocuments, updateDocument } = require('../config/firebaseAdapter');

const users = await queryDocuments('users', 'email', '==', email);
await updateDocument('users', userId, { totalRefills: 5 });
```

---

## Mixed MongoDB + Firebase Setup

You can use **both** simultaneously!

```javascript
const { isFirebaseEnabled } = require('../config/firebaseAdapter');
const User = require('../models/User');

// Automatic fallback
async function getUser(email) {
  if (isFirebaseEnabled) {
    const users = await queryDocuments('users', 'email', '==', email);
    return users[0] || null;
  } else {
    return await User.findOne({ email });
  }
}
```

---

## Firestore Data Types

| Type | Example |
|------|---------|
| String | `"John Doe"` |
| Number | `123`, `45.67` |
| Boolean | `true`, `false` |
| Timestamp | `new Date()` |
| Array | `[1, 2, 3]` |
| Map | `{ name: 'John', age: 30 }` |
| Null | `null` |
| Geolocation | `new admin.firestore.GeoPoint(lat, lng)` |

---

## Firestore Query Examples

```javascript
const adapter = require('../config/firebaseAdapter');

// Find by status
const pending = await adapter.queryDocuments(
  'transactions',
  'status',
  '==',
  'pending'
);

// Find approved refills (requires field exists)
const approved = await adapter.queryDocuments(
  'transactions',
  'status',
  '==',
  'approved'
);

// More complex queries need Firestore API directly
// Example: Get multiple conditions
const { db } = require('../config/firebase');
const snapshot = await db.collection('transactions')
  .where('status', '==', 'approved')
  .where('user_id', '==', userId)
  .get();
```

---

## Environment Setup Checklist

- [ ] Firebase project created
- [ ] Firestore database created
- [ ] Authentication enabled
- [ ] Service account key downloaded
- [ ] `.env` file configured with Firebase credentials
- [ ] `firebase-admin` package installed (`npm install firebase-admin`)
- [ ] `USE_FIREBASE=true` in `.env`
- [ ] Firestore security rules published
- [ ] Collections created (or will auto-create on first write)
- [ ] Tested signup/login in app

---

## Useful Commands

```bash
# Install Firebase Admin SDK
npm install firebase-admin

# Test Firebase connection (add to your code temporarily)
const { db, isFirebaseEnabled } = require('./config/firebase');
console.log('Firebase enabled:', isFirebaseEnabled);

# Export MongoDB data
node exportData.js

# Import to Firestore
node importToFirebase.js
```

---

## Cost Estimation (Firebase Free Tier)

- **Small app** (< 1000 users): Free ✅
- **Medium app** (1000-10000 users): ~$10-50/month
- **Large app** (> 100000 users): Custom pricing

---

**Ready to use Firebase?** Follow FIREBASE_SETUP.md then use these operations! 🔥
