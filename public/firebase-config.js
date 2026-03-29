// Firebase Web Config for Frontend
// Initialize Firebase in the browser for frontend auth and real-time features

const firebaseConfig = {
  apiKey: "AIzaSyCDxUrUe2gN2SQBNpNOI8K80Wt6NgQFGfo",
  authDomain: "ecofill-25860.firebaseapp.com",
  projectId: "ecofill-25860",
  storageBucket: "ecofill-25860.firebasestorage.app",
  messagingSenderId: "989491788186",
  appId: "1:989491788186:web:7f36a09f6f51296295a223",
  measurementId: "G-CQ56FCECDR"
};

// Initialize Firebase (using compat version)
firebase.initializeApp(firebaseConfig);

// Get Firebase services
const firebaseAuth = firebase.auth();
const firebaseDb = firebase.firestore();

console.log('✅ Firebase initialized successfully');

