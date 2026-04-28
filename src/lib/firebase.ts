/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';

let app: FirebaseApp;
let db: Firestore;
let auth: Auth;
let storage: FirebaseStorage;

// We initialize them with placeholders first to satisfy TS and avoid early errors
app = {} as any;
db = {} as any;
auth = {} as any;
storage = {} as any;

const initFirebase = async () => {
  try {
    const firebaseConfig = await import('../../firebase-applet-config.json')
      .then(m => m.default)
      .catch(() => null);

    if (firebaseConfig && firebaseConfig.apiKey) {
      const initializedApp = initializeApp(firebaseConfig);
      app = initializedApp;
      db = getFirestore(initializedApp, firebaseConfig.firestoreDatabaseId);
      auth = getAuth(initializedApp);
      storage = getStorage(initializedApp);
    }
  } catch (e) {
    console.warn("Firebase config not ready");
  }
};

initFirebase();

export { app, db, auth, storage };
