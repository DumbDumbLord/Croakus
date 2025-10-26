import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
    apiKey: "AIzaSyAfdYyMjTKaFpgtEq3OaSmwqX3nYFheStQ",
    authDomain: "w6-c6ab4.firebaseapp.com",
    projectId: "w6-c6ab4",
    storageBucket: "w6-c6ab4.firebasestorage.app",
    messagingSenderId: "744538115211",
    appId: "1:744538115211:web:d3528b4777e589f761588e",
    measurementId: "G-RBVGNZ2SQH",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);

export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
