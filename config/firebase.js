// ============================================
// FIREBASE CONFIGURATION
// ============================================

require('dotenv').config();
const admin = require('firebase-admin');

// Check if Firebase credentials are provided
const useFirebase = process.env.USE_FIREBASE === 'true' && 
                    process.env.FIREBASE_PROJECT_ID &&
                    process.env.FIREBASE_PRIVATE_KEY &&
                    process.env.FIREBASE_CLIENT_EMAIL;

let db = null;

if (useFirebase) {
  try {
    // Initialize Firebase Admin SDK
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL
      }),
      databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseio.com`
    });

    db = admin.firestore();
    console.log('✅ Firebase configured successfully');
  } catch (error) {
    console.error('❌ Firebase initialization error:', error);
    console.log('⚠️  Falling back to MongoDB');
  }
}

module.exports = {
  db,
  auth: useFirebase ? admin.auth() : null,
  storage: useFirebase ? admin.storage() : null,
  isFirebaseEnabled: useFirebase && db !== null
};
