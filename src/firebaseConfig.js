import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBLNjfGv0EKkW6I73zRW2Nucr8nNKkFVYY",
  authDomain: "citas-medicas-f4116.firebaseapp.com",
  projectId: "citas-medicas-f4116",
  storageBucket: "citas-medicas-f4116.firebasestorage.app",
  messagingSenderId: "265938843571",
  appId: "1:265938843571:web:bbaef73e963ed3a1f07dc6",
  measurementId: "G-HFTLZD6KS2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export const db = getFirestore(app);
