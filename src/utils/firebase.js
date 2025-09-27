// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// Todo : Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCa0cSXcbfQpRgeNPAewjRZ7UCpyhnTon0",
  authDomain: "netflixgpt-ebe37.firebaseapp.com",
  projectId: "netflixgpt-ebe37",
  storageBucket: "netflixgpt-ebe37.firebasestorage.app",
  messagingSenderId: "26499909968",
  appId: "1:26499909968:web:81eeadda755ee14b710455",
  measurementId: "G-XZC3CR1GT2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();