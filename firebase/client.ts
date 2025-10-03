// Import the functions you need from the SDKs you need
import { getApps, initializeApp } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";
import { FirebaseStorage, getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB_kb7L9_nqjITJxDlxNIyV1WkzpGplSh4",
  authDomain: "fire-homes-course-34d9a.firebaseapp.com",
  projectId: "fire-homes-course-34d9a",
  storageBucket: "fire-homes-course-34d9a.firebasestorage.app",
  messagingSenderId: "335958971013",
  appId: "1:335958971013:web:4c5fc9d96f895225530fec",
};

let auth: Auth;
let storage: FirebaseStorage;

const currentApp = getApps();
if (!currentApp.length) {
  const app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  storage = getStorage(app);
} else {
  const app = currentApp[0];
  auth = getAuth(app);
  storage = getStorage(app);
}

export { auth, storage };
