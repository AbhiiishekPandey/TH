import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA0YRK7N6CfCv-vv5wFHbc_KE6bymYNNC0",
    authDomain: "th-garments.firebaseapp.com",
    projectId: "th-garments",
    storageBucket: "th-garments.firebasestorage.app",
    messagingSenderId: "180912715158",
    appId: "1:180912715158:web:b540fb5ea4ee22502e19b7",
    measurementId: "G-EYHF1VX6JX"
};



// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const db = getFirestore(app);
