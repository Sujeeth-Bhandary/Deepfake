import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAaC7X9OXC-Izo1KcScvg3eeaCnTe3yR3A",
  authDomain: "deepfake-auth-e79a8.firebaseapp.com",
  projectId: "deepfake-auth-e79a8",
  storageBucket: "deepfake-auth-e79a8.firebasestorage.app",
  messagingSenderId: "476529136440",
  appId: "1:476529136440:web:19b252ca209b4f663f67cd",
  measurementId: "G-0CRCGHYRWW"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
