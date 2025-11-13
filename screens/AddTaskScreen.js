import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  addDailyXP,
  loadStress,
  loadTasks,
  loadXP,
  saveStress,
  saveTasks,
  saveXP,
} from "../components/Storage";
import TaskItem from "../components/TaskItem";

const CATEGORIES = [
  { id: "work", label: "Trabalho", color: "#1A73E8" },
  { id: "family", label: "Família", color: "#34A853" },
  { id: "study", label: "Estudo", color: "#8E44AD" },
  { id: "health", label: "Saúde", color: "#E91E63" },
  { id: "other", label: "Outro", color: "#FBBC05" },
];

export default function AddTaskScreen() {
  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("work");
  const [selectedStatus, setSelectedStatus] = useState("pending");

  useEffect(() => {
    (async () => {
      const saved = await loadTasks();
      setTasks(saved);
    })();
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  /* ---------------------------------------
     ADD TASK
  --------------------------------------- */
  async function addTask() {
    if (!title.trim()) return Alert.alert("Preencha o título");

    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      done: selectedStatus === "done",
      date: new Date().toISOString(),
      category: selectedCategory,
    };

    setTasks([newTask, ...tasks]);

    // XP
    let xp = await loadXP();
    if (newTask.done) {
      xp += 10;
      await addDailyXP(10);
    }
    await saveXP(xp);

    // Estresse
    let stress = await loadStress();
    stress += newTask.done ? -2 : +1;
    await saveStress(Math.max(0, stress));

    setTitle("");
    setSelectedStatus("pending");
  }

  /* ---------------------------------------
     TOGGLE TASK
  --------------------------------------- */
  async function toggleTask(id) {
    const updated = tasks.map((t) =>
      t.id === id ? { ...t, done: !t.done } : t
    );
    setTasks(updated);

    const t = updated.find((x) => x.id === id);
    let xp = await loadXP();
    let stress = await loadStress();

    if (t.done) {
      xp += 10;
      stress = Math.max(0, stress - 2);
      await addDailyXP(10);
    } else {
      xp = Math.max(0, xp - 10);
      stress += 1;
    }

    await saveXP(xp);
    await saveStress(stress);
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  /* ---------------------------------------
     UI
  --------------------------------------- */
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adicionar Atividade</Text>

      {/* CATEGORIAS */}
      <View style={styles.categoryRow}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            onPress={() => setSelectedCategory(cat.id)}
            style={[
              styles.categoryButton,
              selectedCategory === cat.id && { backgroundColor: cat.color },
            ]}
          >
            <Text
              style={{
                color: selectedCategory === cat.id ? "#fff" : "#555",
                fontWeight: "bold",
              }}
            >
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* TÍTULO */}
      <TextInput
        placeholder="Título da tarefa"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      {/* STATUS */}
      <View style={styles.statusRow}>
        <TouchableOpacity
          style={[
            styles.statusButton,
            selectedStatus === "pending" && styles.statusActivePending,
          ]}
          onPress={() => setSelectedStatus("pending")}
        >
          <Text
            style={{
              color: selectedStatus === "pending" ? "#fff" : "#333",
              fontWeight: "bold",
            }}
          >
            Pendente
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.statusButton,
            selectedStatus === "done" && styles.statusActiveDone,
          ]}
          onPress={() => setSelectedStatus("done")}
        >
          <Text
            style={{
              color: selectedStatus === "done" ? "#fff" : "#333",
              fontWeight: "bold",
            }}
          >
            Concluída
          </Text>
        </TouchableOpacity>
      </View>

      {/* BOTÃO */}
      <TouchableOpacity style={styles.addButton} onPress={addTask}>
        <Text style={styles.addButtonText}>+ Adicionar tarefa</Text>
      </TouchableOpacity>

      {/* LISTA */}
      <FlatList
        data={tasks}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={toggleTask} onDelete={deleteTask} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#F4F8FF" },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1A2E66",
    marginBottom: 16,
  },
  categoryRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 16,
    justifyContent: "space-between",
  },
  categoryButton: {
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    width: "30%",
    alignItems: "center",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    borderColor: "#ddd",
    borderWidth: 1,
    marginBottom: 12,
    fontSize: 16,
  },
  statusRow: { flexDirection: "row", marginBottom: 16 },
  statusButton: {
    flex: 1,
    padding: 14,
    backgroundColor: "#eee",
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 3,
  },
  statusActivePending: { backgroundColor: "#F39C12" },
  statusActiveDone: { backgroundColor: "#34A853" },
  addButton: {
    backgroundColor: "#1A73E8",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  addButtonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
