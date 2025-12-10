// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDpEGAYs7IVDnXwUkWMNYaOEvPyKMHpoms",
  authDomain: "todomanager-bc2bf.firebaseapp.com",
  projectId: "todomanager-bc2bf",
  storageBucket: "todomanager-bc2bf.firebasestorage.app",
  messagingSenderId: "202349509730",
  appId: "1:202349509730:web:30b9b30548e40a07b4653b"
};
const app = initializeApp(firebaseConfig);
export const authFeature = getAuth(app)
export const database = getFirestore(app)