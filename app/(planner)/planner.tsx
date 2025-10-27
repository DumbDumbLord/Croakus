import React, { useEffect, useMemo, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import {
  Alert,
  FlatList,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../components/Header";
import { Calendar, DateObject } from "react-native-calendars";
import DateTimePicker from "@react-native-community/datetimepicker";
import type { AndroidEvent } from "@react-native-community/datetimepicker";
import { addCoins, getUid } from "../../src/services/coins";
import { incrementTasksCompleted, decrementTasksCompleted } from "../../src/services/userStats";

// firestore
import { db } from "../../config/firebase";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  where,
} from "firebase/firestore";

type Task = {
  id: string;
  title: string;
  date: string;      // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  done: boolean;
};

const isWeb = Platform.OS === "web";

const pad = (n: number) => (n < 10 ? `0${n}` : String(n));
const toYMD = (d = new Date()) => d.toISOString().slice(0, 10);
const formatHHMM = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
const parseHHMM = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
};
const addMinutes = (d: Date, minutes: number) => {
  const nd = new Date(d);
  nd.setMinutes(nd.getMinutes() + minutes);
  return nd;
};
const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Web time input component */
function TimeField({
                     label,
                     value,
                     onChange,
                   }: {
  label: string;
  value: Date;
  onChange: (d: Date) => void;
}) {
  if (!isWeb) return null;
  const hh = (n: number) => (n < 10 ? `0${n}` : String(n));
  const toHHMM = (d: Date) => `${hh(d.getHours())}:${hh(d.getMinutes())}`;

  return (
      <View style={styles.timeRow}>
        <Text style={styles.timeLabel}>{label}</Text>
        <TextInput
            style={[styles.timeButton, { textAlign: "center" }]}
            value={toHHMM(value)}
            onChangeText={(txt) => {
              const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(txt);
              if (!m) return;
              const d = new Date(value);
              d.setHours(Number(m[1]), Number(m[2]), 0, 0);
              onChange(d);
            }}
            placeholder="HH:mm"
            inputMode="numeric"
            maxLength={5}
        />
      </View>
  );
}

const PlannerPage = () => {
  const [selectedDate, setSelectedDate] = useState<string>(toYMD());
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);
  // 新增：读取来源
  const { source } = useLocalSearchParams<{ source?: string }>();
  const homePath = source && typeof source === "string" && source.length ? source : undefined;

  // shared state of creating and editing
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newStartTime, setNewStartTime] = useState<Date>(new Date());
  const [newEndTime, setNewEndTime] = useState<Date>(addMinutes(new Date(), 30));

  // Android time picker switch
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  // filter by time + start time ascending
  useEffect(() => {
    const uid = getUid();
    const q = query(
        collection(db, "users", uid, "tasks"),
        where("date", "==", selectedDate),
        orderBy("startTime", "asc")
    );
    const unsub = onSnapshot(q, (snap) => {
      const list: Task[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Task, "id">),
      })) as Task[];
      setTasks(list);
    });
    return () => unsub();
  }, [selectedDate]);

  /** create mode */
  const openCreate = () => {
    setEditingId(null);
    setNewTitle("");
    const now = new Date(); now.setSeconds(0, 0);
    setNewStartTime(now);
    setNewEndTime(addMinutes(now, 30));
    setShowModal(true);
  };

  /** edit mode */
  const openEdit = (t: Task) => {
    setEditingId(t.id);
    setNewTitle(t.title);
    setNewStartTime(parseHHMM(t.startTime));
    setNewEndTime(parseHHMM(t.endTime));
    setShowModal(true);
  };

  /** save to Firestore */
  const saveTask = async () => {
    const title = newTitle.trim();
    if (!title) {
      Alert.alert("Please enter task name");
      return;
    }
    if (newEndTime <= newStartTime) {
      Alert.alert("End time should be later than start time");
      return;
    }

    const uid = getUid();
    const payload = {
      title,
      date: selectedDate,
      startTime: formatHHMM(newStartTime),
      endTime: formatHHMM(newEndTime),
      done: false as boolean,
    };

    if (editingId) {
      const ref = doc(db, "users", uid, "tasks", editingId);
      await updateDoc(ref, payload);
    } else {
      await addDoc(collection(db, "users", uid, "tasks"), payload);
    }
    setShowModal(false);
  };

  // toggle complete
  const toggle = async (t: Task) => {
    const uid = getUid();
    const toDone = !t.done;
    await updateDoc(doc(db, "users", uid, "tasks", t.id), { done: toDone });
    if (toDone) {
      await addCoins(2);
      await incrementTasksCompleted();
    } else {
      await decrementTasksCompleted();
    }
  };

  // delete
  const remove = async (id: string) => {
    const uid = getUid();
    await deleteDoc(doc(db, "users", uid, "tasks", id));
  };

  // startTime & title asc
  const dayTasks = useMemo(
      () =>
          tasks
              .slice()
              .sort((a, b) => (toMinutes(a.startTime) - toMinutes(b.startTime)) || a.title.localeCompare(b.title)),
      [tasks]
  );

  const marked: Record<string, any> = {
    [selectedDate]: { selected: true, selectedColor: "#2E7D32", selectedTextColor: "#fff" },
  };

  // Android: pick start time
  const onChangeStart = (_: AndroidEvent, date?: Date) => {
    if (Platform.OS === "android") setShowStartPicker(false);
    if (date) {
      let nextEnd = newEndTime;
      if (date >= newEndTime) nextEnd = addMinutes(date, 30);
      setNewStartTime(date);
      setNewEndTime(nextEnd);
    }
  };

  // Android: pick end time
  const onChangeEnd = (_: AndroidEvent, date?: Date) => {
    if (Platform.OS === "android") setShowEndPicker(false);
    if (date) {
      if (date <= newStartTime) {
        Alert.alert("End time should be later than start time");
        return;
      }
      setNewEndTime(date);
    }
  };

  return (
      <SafeAreaView edges={["top"]} style={styles.background}>
        <Header />
        <View style={styles.centreCanvas}>
          {/* calendar */}
          <Calendar
              current={selectedDate}
              onDayPress={(d: DateObject) => setSelectedDate(d.dateString)}
              markedDates={marked}
              style={{ marginVertical: 8, borderRadius: 12 }}
              theme={{
                calendarBackground: "#E6F1E6",
                monthTextColor: "#2E7D32",
                arrowColor: "#2E7D32",
                todayTextColor: "#2E7D32",
                selectedDayBackgroundColor: "#2E7D32",
                selectedDayTextColor: "#fff",
              }}
          />

          {/* Add */}
          <Pressable onPress={openCreate} style={styles.addButton}>
            <Text style={{ color: "white", fontWeight: "700" }}>+ Add</Text>
          </Pressable>

          {/* list */}
          <FlatList
              data={dayTasks}
              keyExtractor={(item) => item.id}
              contentContainerStyle={{ paddingVertical: 8 }}
              renderItem={({ item }) => (
                  <Pressable onPress={() => openEdit(item)} style={styles.taskItem}>
                    <Pressable onPress={() => toggle(item)} style={styles.checkbox}>
                      <Text style={{ color: "white" }}>{item.done ? "✓" : ""}</Text>
                    </Pressable>

                    <View style={{ flex: 1 }}>
                      <Text style={[styles.taskTitle, item.done && styles.taskDone]} numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text style={styles.taskTime}>
                        {item.startTime} – {item.endTime}
                      </Text>
                    </View>

                    <Pressable onPress={() => remove(item.id)} style={styles.deleteButton}>
                      <Text style={{ color: "#B00020" }}>Delete</Text>
                    </Pressable>
                  </Pressable>
              )}
              ListEmptyComponent={
                <Text style={{ color: "#2E7D32", opacity: 0.7, textAlign: "center", marginTop: 16 }}>
                  No tasks today, click “+ Add” to add a new task.
                </Text>
              }
          />

          {/* create/edit */}
          <Modal visible={showModal} transparent animationType="slide" onRequestClose={() => setShowModal(false)}>
            <View style={styles.modalBackdrop}>
              <View style={styles.modalCard}>
                <Text style={styles.modalTitle}>{editingId ? "Edit Task" : "Create Task"}</Text>

                <TextInput
                    placeholder="Task name"
                    value={newTitle}
                    onChangeText={setNewTitle}
                    style={styles.input}
                    placeholderTextColor="#8aa88a"
                />

                {/* start time */}
                {isWeb ? (
                    <TimeField
                        label="Start Time"
                        value={newStartTime}
                        onChange={(d) => {
                          let nextEnd = newEndTime;
                          if (d >= newEndTime) nextEnd = new Date(d.getTime() + 30 * 60 * 1000);
                          setNewStartTime(d);
                          setNewEndTime(nextEnd);
                        }}
                    />
                ) : (
                    <>
                      <View style={styles.timeRow}>
                        <Text style={styles.timeLabel}>Start Time</Text>
                        <Pressable onPress={() => setShowStartPicker(true)} style={styles.timeButton}>
                          <Text style={styles.timeButtonText}>{formatHHMM(newStartTime)}</Text>
                        </Pressable>
                      </View>
                      {showStartPicker && (
                          <DateTimePicker
                              mode="time"
                              value={newStartTime}
                              onChange={onChangeStart}
                              display={Platform.OS === "ios" ? "spinner" : "default"}
                          />
                      )}
                    </>
                )}

                {/* end time */}
                {isWeb ? (
                    <TimeField
                        label="End Time"
                        value={newEndTime}
                        onChange={(d) => {
                          if (d <= newStartTime) {
                            Alert.alert("End time should be later than start time");
                            return;
                          }
                          setNewEndTime(d);
                        }}
                    />
                ) : (
                    <>
                      <View style={styles.timeRow}>
                        <Text style={styles.timeLabel}>End Time</Text>
                        <Pressable onPress={() => setShowEndPicker(true)} style={styles.timeButton}>
                          <Text style={styles.timeButtonText}>{formatHHMM(newEndTime)}</Text>
                        </Pressable>
                      </View>
                      {showEndPicker && (
                          <DateTimePicker
                              mode="time"
                              value={newEndTime}
                              onChange={onChangeEnd}
                              display={Platform.OS === "ios" ? "spinner" : "default"}
                          />
                      )}
                    </>
                )}

                <View style={styles.modalActions}>
                  <Pressable onPress={() => setShowModal(false)} style={[styles.modalBtn, styles.btnSecondary]}>
                    <Text style={styles.btnSecondaryText}>Cancel</Text>
                  </Pressable>
                  <Pressable onPress={saveTask} style={[styles.modalBtn, styles.btnPrimary]}>
                    <Text style={styles.btnPrimaryText}>Save</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      </SafeAreaView>
  );
};

export default PlannerPage;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    alignItems: "stretch",
    justifyContent: "center",
    backgroundColor: "#085b2dff",
  },
  centreCanvas: {
    flex: 1,
    backgroundColor: "#E6F1E6",
    alignItems: "stretch",
    justifyContent: "flex-start",
    padding: 12,
  },
  addButton: {
    backgroundColor: "#2E7D32",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    alignSelf: "flex-end",
    marginBottom: 8,
  },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 12,
    marginVertical: 6,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: "#2E7D32",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  taskTitle: {
    color: "#2E7D32",
    fontWeight: "700",
    fontSize: 16,
  },
  taskDone: {
    textDecorationLine: "line-through",
    opacity: 0.6,
  },
  taskTime: {
    color: "#2E7D32",
    opacity: 0.8,
    marginTop: 2,
  },
  deleteButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "flex-end",
  },
  modalCard: {
    backgroundColor: "white",
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2E7D32",
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#BFD8BF",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#2E7D32",
    marginBottom: 12,
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  timeLabel: {
    color: "#2E7D32",
    fontWeight: "600",
  },
  timeButton: {
    borderWidth: 1,
    borderColor: "#BFD8BF",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 100,
    alignItems: "center",
  },
  timeButtonText: {
    color: "#2E7D32",
    fontWeight: "600",
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 12,
    gap: 10,
  },
  modalBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  btnPrimary: {
    backgroundColor: "#2E7D32",
  },
  btnPrimaryText: {
    color: "white",
    fontWeight: "700",
  },
  btnSecondary: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#2E7D32",
  },
  btnSecondaryText: {
    color: "#2E7D32",
    fontWeight: "700",
  },
});
