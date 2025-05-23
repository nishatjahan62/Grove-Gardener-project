// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAjww_dBGb3SpCRS3OZok8QTxVLJqN1dY0",
  authDomain: "ph-b11-assignment-10.firebaseapp.com",
  projectId: "ph-b11-assignment-10",
  storageBucket: "ph-b11-assignment-10.firebasestorage.app",
  messagingSenderId: "324849332309",
  appId: "1:324849332309:web:d5d99e2ea07f33bd3fa4dc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app