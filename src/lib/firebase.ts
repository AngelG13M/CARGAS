// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
// IMPORTANT: This is a public configuration and is safe to expose.
// Security is handled by Firestore Security Rules.
const firebaseConfig = {
  projectId: 'studio-2205725593-caf60',
  appId: '1:75987445209:web:aa82fd3e7504362c96a5c8',
  apiKey: 'AIzaSyBw1QIgh7bJ-nzJVPnFmxU17ixd5ATezBY',
  authDomain: 'studio-2205725593-caf60.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '75987445209',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);