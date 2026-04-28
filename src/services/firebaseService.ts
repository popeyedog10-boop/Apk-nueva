/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  collection, 
  addDoc, 
  updateDoc, 
  doc, 
  onSnapshot, 
  query, 
  orderBy, 
  setDoc,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, auth, storage } from '../lib/firebase';
import { Match, Player, PaymentSummary, OperationType, FirestoreErrorInfo } from '../types';

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export const firebaseService = {
  // Create Match
  async createMatch(match: Omit<Match, 'id'>): Promise<string> {
    const path = 'matches';
    try {
      const docRef = await addDoc(collection(db, path), {
        ...match,
        createdAt: serverTimestamp()
      });
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
      return '';
    }
  },

  // Get Team Stream (Live)
  getTeamStream(onUpdate: (players: Player[]) => void) {
    const path = 'players';
    
    // Safety check: if Firebase is not yet initialized, return empty and a dummy unsubscribe
    if (!db || typeof db.app === 'undefined') {
      console.warn("Firestore not initialized yet. Returning empty team stream.");
      onUpdate([]);
      const dummy = () => {};
      (dummy as any).isDummy = true;
      return dummy;
    }

    try {
      const q = query(collection(db, path), orderBy('nombre', 'asc'));
      
      return onSnapshot(q, (snapshot) => {
        const players = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Player[];
        onUpdate(players);
      }, (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      });
    } catch (e) {
      console.error("Error setting up stream:", e);
      onUpdate([]);
      return () => {};
    }
  },

  // Toggle Payment Status
  async togglePaymentStatus(playerId: string, isPaid: boolean) {
    const path = `players/${playerId}`;
    try {
      const playerRef = doc(db, 'players', playerId);
      await updateDoc(playerRef, {
        statusConfirmacion: isPaid
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  // Get Matches Stream (Live)
  getMatchesStream(onUpdate: (matches: Match[]) => void) {
    const path = 'matches';
    if (!db || typeof db.app === 'undefined') {
      onUpdate([]);
      const dummy = () => {};
      (dummy as any).isDummy = true;
      return dummy;
    }

    try {
      const q = query(collection(db, path), orderBy('createdAt', 'desc'));
      return onSnapshot(q, (snapshot) => {
        const matches = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Match[];
        onUpdate(matches);
      }, (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      });
    } catch (e) {
      console.error("Error setting up matches stream:", e);
      onUpdate([]);
      return () => {};
    }
  },
  async uploadCaptainPhoto(file: File): Promise<string> {
    const fileName = `captain_${Date.now()}_${file.name}`;
    const storageRef = ref(storage, `photos/${fileName}`);
    try {
      await uploadBytes(storageRef, file);
      return await getDownloadURL(storageRef);
    } catch (error) {
      console.error("Storage Error:", error);
      throw error;
    }
  },

  // Update Player with Photo
  async updatePlayerPhoto(playerId: string, photoUrl: string) {
    const path = `players/${playerId}`;
    try {
      const playerRef = doc(db, 'players', playerId);
      await updateDoc(playerRef, { fotoUrl: photoUrl });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  }
};
