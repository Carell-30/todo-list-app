import { addDoc, collection, onSnapshot, orderBy, query } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { db } from "../../firebaseConfig";

// ✅ Define the task type
type Task = {
  id: string;
  text: string;
};

export default function TodoScreen() {
  const [task, setTask] = useState(""); // input text
  const [taskList, setTaskList] = useState<Task[]>([]); // list of tasks

  // ✅ Fetch tasks from Firestore in real-time
  useEffect(() => {
    const q = query(collection(db, "tasks"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: Task[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        text: doc.data().text,
      }));
      setTaskList(items);
    });

    return unsubscribe; // cleanup on unmount
  }, []);

  // ✅ Add a new task
  const addTask = async () => {
    if (!task.trim()) return; // ignore empty tasks

    await addDoc(collection(db, "tasks"), {
      text: task.trim(),
      createdAt: Date.now(),
    });

    setTask(""); // clear input
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>To-Do List</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter task..."
        value={task}
        onChangeText={setTask}
      />

      <Button title="Add Task" onPress={addTask} />

      <FlatList
        data={taskList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={styles.task}>{item.text}</Text>}
      />
    </View>
  );
}

// ✅ Styles
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  header: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  task: {
    padding: 10,
    backgroundColor: "#eee",
    marginBottom: 8,
    borderRadius: 8,
    fontSize: 16,
  },
});
