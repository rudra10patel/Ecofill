// ============================================
// FIREBASE FIRESTORE ADAPTER
// ============================================

const { db, isFirebaseEnabled } = require('./firebase');

/**
 * Collection Operations
 */

// Create document
const createDocument = async (collection, docId, data) => {
  if (!isFirebaseEnabled) {
    throw new Error('Firebase not enabled');
  }
  
  await db.collection(collection).doc(docId).set({
    ...data,
    createdAt: new Date(),
    updatedAt: new Date()
  });
  
  return { id: docId, ...data };
};

// Add document (auto-id)
const addDocument = async (collection, data) => {
  if (!isFirebaseEnabled) {
    throw new Error('Firebase not enabled');
  }
  
  const doc = await db.collection(collection).add({
    ...data,
    createdAt: new Date(),
    updatedAt: new Date()
  });
  
  return { id: doc.id, ...data };
};

// Get document
const getDocument = async (collection, docId) => {
  if (!isFirebaseEnabled) {
    throw new Error('Firebase not enabled');
  }
  
  const doc = await db.collection(collection).doc(docId).get();
  
  if (!doc.exists) {
    return null;
  }
  
  return { id: doc.id, ...doc.data() };
};

// Get all documents
const getAllDocuments = async (collection) => {
  if (!isFirebaseEnabled) {
    throw new Error('Firebase not enabled');
  }
  
  const snapshot = await db.collection(collection).get();
  const docs = [];
  
  snapshot.forEach(doc => {
    docs.push({ id: doc.id, ...doc.data() });
  });
  
  return docs;
};

// Query documents
const queryDocuments = async (collection, field, operator, value) => {
  if (!isFirebaseEnabled) {
    throw new Error('Firebase not enabled');
  }
  
  const snapshot = await db.collection(collection)
    .where(field, operator, value)
    .get();
  
  const docs = [];
  snapshot.forEach(doc => {
    docs.push({ id: doc.id, ...doc.data() });
  });
  
  return docs;
};

// Update document
const updateDocument = async (collection, docId, data) => {
  if (!isFirebaseEnabled) {
    throw new Error('Firebase not enabled');
  }
  
  await db.collection(collection).doc(docId).update({
    ...data,
    updatedAt: new Date()
  });
  
  return { id: docId, ...data };
};

// Delete document
const deleteDocument = async (collection, docId) => {
  if (!isFirebaseEnabled) {
    throw new Error('Firebase not enabled');
  }
  
  await db.collection(collection).doc(docId).delete();
  
  return { id: docId, deleted: true };
};

// Batch operations
const batchWrite = async (operations) => {
  if (!isFirebaseEnabled) {
    throw new Error('Firebase not enabled');
  }
  
  const batch = db.batch();
  
  operations.forEach(op => {
    const ref = db.collection(op.collection).doc(op.docId);
    if (op.type === 'set') {
      batch.set(ref, op.data);
    } else if (op.type === 'update') {
      batch.update(ref, op.data);
    } else if (op.type === 'delete') {
      batch.delete(ref);
    }
  });
  
  await batch.commit();
};

module.exports = {
  createDocument,
  addDocument,
  getDocument,
  getAllDocuments,
  queryDocuments,
  updateDocument,
  deleteDocument,
  batchWrite,
  isFirebaseEnabled
};
