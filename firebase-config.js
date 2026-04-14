import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "ВАШ_API_KEY",
    authDomain: "web44-20980.firebaseapp.com",
    projectId: "web44-20980",
    storageBucket: "web44-20980.appspot.com",
    messagingSenderId: "ВАШ_ID",
    appId: "ВАШ_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); // Експорт для автентифікації [cite: 85]
export const db = getFirestore(app); // Експорт для бази даних [cite: 180]