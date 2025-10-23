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

// TODO: 将来接入 Firebase Auth 后改成真实 uid
export const getUid = () => "DEV";

/** 确保用户文档存在（初始化 coins=0） */
export async function ensureUserDoc() {
    const uid = getUid();
    const ref = doc(db, "users", uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
        await setDoc(ref, { coins: 0 }, { merge: true });
    }
    return ref;
}

/** 订阅金币数量（Header 用） */
export function subscribeCoins(
    cb: (coins: number) => void
) {
    const uid = getUid();
    const ref = doc(db, "users", uid);
    // 若文档还没创建，先创建一个
    ensureUserDoc().catch(() => {});
    return onSnapshot(ref, (snap) => {
        const coins = (snap.data()?.coins ?? 0) as number;
        cb(coins);
    });
}

/** 发放金币（正数增加，负数减少） */
export async function addCoins(amount: number) {
    const uid = getUid();
    const ref = doc(db, "users", uid);
    await ensureUserDoc();
    await updateDoc(ref, { coins: increment(amount) });
}
