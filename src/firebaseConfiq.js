// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyASQS7iJ-wNVqmtEOtcVkMUrlQu_h3Dpzs",
  authDomain: "to-do-mosfiq.firebaseapp.com",
  projectId: "to-do-mosfiq",
  storageBucket: "to-do-mosfiq.firebasestorage.app",
  messagingSenderId: "774235219909",
  appId: "1:774235219909:web:91c03b979edbb10e0a4dac",
  measurementId: "G-SPF2SVZWRP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default firebaseConfig