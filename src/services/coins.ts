import { db, auth } from "../../config/firebase";
import {
    doc,
    getDoc,
    onSnapshot,
    setDoc,
    updateDoc,
    increment,
} from "firebase/firestore";
import { signInAnonymously } from "firebase/auth";

let uidPromise: Promise<string> | null = null;

async function initAuth(): Promise<string> {
    if (!uidPromise) {
        uidPromise = (async () => {
            if (auth.currentUser) {
                return auth.currentUser.uid;
            }

            const userCredential = await signInAnonymously(auth);
            return userCredential.user.uid;
        })();
    }
    return uidPromise;
}

export const getUid = (): string => {
    // For synchronous calls, return current user or "DEV" as fallback
    return auth.currentUser?.uid || "DEV";
};

export const getUidAsync = async (): Promise<string> => {
    return await initAuth();
};

export async function ensureUserDoc() {
    const uid = getUid();
    const ref = doc(db, "users", uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
        await setDoc(ref, { coins: 0 }, { merge: true });
    }
    return ref;
}

export function subscribeCoins(
    cb: (coins: number) => void
) {
    const uid = getUid();
    const ref = doc(db, "users", uid);
    ensureUserDoc().catch(() => {});
    return onSnapshot(ref, (snap) => {
        const coins = (snap.data()?.coins ?? 0) as number;
        cb(coins);
    });
}

export async function addCoins(amount: number) {
    const uid = getUid();
    const ref = doc(db, "users", uid);
    await ensureUserDoc();
    await updateDoc(ref, { coins: increment(amount) });
}
