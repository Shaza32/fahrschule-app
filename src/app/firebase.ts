// src/app/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
    apiKey: "AIzaSyAOKUBNNefEtTqtgm7ZYE8cpy27l4G1DY8",
    authDomain: "shaza-fahrschule.firebaseapp.com",
    projectId: "shaza-fahrschule",
    storageBucket: "shaza-fahrschule.appspot.com",
    messagingSenderId: "18859776551",
    appId: "1:18859776551:web:79c176916164f134fb4c02",
    measurementId: "G-DG6D0LMEWE"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
