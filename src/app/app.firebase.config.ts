const localFirebaseConfig = (window as any).CAPS_FIREBASE_CONFIG;

export const FIREBASE_CONFIG = localFirebaseConfig || {
  apiKey: '',
  authDomain: '',
  databaseURL: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: ''
};
