import { useAuthStore } from "@/store/useAuthStore";
import { useRoleStore } from "@/store/useRoleStore";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from "firebase/auth";

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
    console.log("Firebase API Key:", process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.slice(0, 10));

  try {
    const result = await signInWithPopup(auth, provider) as { user: { getIdToken: () => Promise<string> } };
    // const token = await result.user.getIdToken();
    // console.log("Token first 10 chars:", token.slice(0, 10));
    return result.user;
  } catch (error) {
    console.error("Error during sign-in:", error);
    throw error;
  }
};
export const signOutUser = async () => {
  try {
    await signOut(auth);
    console.log("User signed out successfully");
  } catch (error) {
    console.error("Error during sign-out:", error);
    throw error;
  }
};

// Sync auth state with store
onAuthStateChanged(auth, (user) => {
    useAuthStore.getState().setUser(user ? {
        uid: user.uid,
        email: user.email || "",
        displayName: user.displayName,
    } : null);
    useRoleStore.getState().setRole("Patient"); // Reset to default role on auth 
  });