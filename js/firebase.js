// Isi konfigurasi dari Firebase Console > Project settings > Your apps > Web app.
// Konfigurasi web Firebase boleh berada di frontend; keamanan wajib ditegakkan lewat Rules.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { getStorage } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js';

export const firebaseConfig = {
  apiKey: 'ISI_API_KEY',
  authDomain: 'ISI_PROJECT_ID.firebaseapp.com',
  projectId: 'ISI_PROJECT_ID',
  storageBucket: 'ISI_PROJECT_ID.firebasestorage.app',
  messagingSenderId: 'ISI_MESSAGING_SENDER_ID',
  appId: 'ISI_APP_ID'
};

export const isConfigured = !Object.values(firebaseConfig).some(v => String(v).startsWith('ISI_'));
export let app, auth, db, storage;
if (isConfigured) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
}
