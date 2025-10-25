// src/services/coins.ts
import { db } from "../../config/firebase";
import {
    doc,
    getDoc,
    onSnapshot,
    setDoc,
    updateDoc,
    increment,
} from "firebase/firestore";

export const getUid = () => "DEV";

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
