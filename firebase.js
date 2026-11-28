import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDmpOgCM73tohbAHCR8jc0nxc3v26btcIg",
    authDomain: "haris-portfolio-ba746.firebaseapp.com",
    projectId: "haris-portfolio-ba746",
    storageBucket: "haris-portfolio-ba746.firebasestorage.app",
    messagingSenderId: "564449179981",
    appId: "1:564449179981:web:0424cb81e3def17fd8df04"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);