// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getAuth} from 'firebase/auth';
import {getFirestore} from "firebase/firestore";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAAcvKiuoK6Nl39RX2LuVLtC5fAkQm8lWo",
  authDomain: "project-7-chat.firebaseapp.com",
  projectId: "project-7-chat",
  storageBucket: "project-7-chat.firebasestorage.app",
  messagingSenderId: "407796459151",
  appId: "1:407796459151:web:11ff596415b3f36be2b2fa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export {auth,db}