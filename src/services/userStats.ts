import { db } from "../../config/firebase";
import {
    doc,
    getDoc,
    onSnapshot,
    setDoc,
    updateDoc,
    increment,
} from "firebase/firestore";
import { getUid } from "./coins";

export type UserStats = {
    minutesFocused: number;
    tasksCompleted: number;
};

// Get the start of the current week (Monday)
function getWeekStart(date = new Date()): string {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
    d.setDate(diff);
    d.setHours(0, 0, 0, 0);
    return d.toISOString().split('T')[0]; // Returns YYYY-MM-DD
}

export async function ensureUserStatsDoc() {
    const uid = getUid();
    const ref = doc(db, "users", uid);
    const snap = await getDoc(ref);
    const currentWeekStart = getWeekStart();

    if (!snap.exists()) {
        await setDoc(ref, {
            coins: 0,
            minutesFocused: 0,
            tasksCompleted: 0,
            weekStartDate: currentWeekStart,
        }, { merge: true });
    } else {
        // Check if we need to reset for a new week
        const data = snap.data();
        const storedWeekStart = data?.weekStartDate;

        if (storedWeekStart !== currentWeekStart) {
            // New week, reset stats
            await updateDoc(ref, {
                minutesFocused: 0,
                tasksCompleted: 0,
                weekStartDate: currentWeekStart,
            });
        }
    }
    return ref;
}

export function subscribeUserStats(
    cb: (stats: UserStats) => void
) {
    const uid = getUid();
    const ref = doc(db, "users", uid);

    ensureUserStatsDoc().catch(() => {});

    return onSnapshot(ref, async (snap) => {
        const data = snap.data();
        const currentWeekStart = getWeekStart();
        const storedWeekStart = data?.weekStartDate;

        // If week has changed, trigger reset
        if (storedWeekStart !== currentWeekStart) {
            await ensureUserStatsDoc();
            return;
        }

        const stats: UserStats = {
            minutesFocused: (data?.minutesFocused ?? 0) as number,
            tasksCompleted: (data?.tasksCompleted ?? 0) as number,
        };
        cb(stats);
    });
}

export async function addMinutesFocused(minutes: number) {
    const uid = getUid();
    const ref = doc(db, "users", uid);
    await ensureUserStatsDoc();
    await updateDoc(ref, { minutesFocused: increment(minutes) });
}

export async function incrementTasksCompleted() {
    const uid = getUid();
    const ref = doc(db, "users", uid);
    await ensureUserStatsDoc();
    await updateDoc(ref, { tasksCompleted: increment(1) });
}

export async function decrementTasksCompleted() {
    const uid = getUid();
    const ref = doc(db, "users", uid);
    await ensureUserStatsDoc();
    await updateDoc(ref, { tasksCompleted: increment(-1) });
}
