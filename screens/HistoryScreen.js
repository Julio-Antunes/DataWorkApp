import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { loadTasks, saveTasks } from "../components/Storage";

const CATEGORY_LABELS = {
  work: "Trabalho",
  family: "Família",
  study: "Estudo",
  health: "Saúde",
  other: "Outro",
};

export default function HistoryScreen() {
  const [tasks, setTasks] = useState([]);

  // Atualiza automaticamente ao abrir a tela
  useFocusEffect(
    useCallback(() => {
      async function load() {
        const saved = await loadTasks();
        setTasks(saved || []);
      }
      load();
    }, [])
  );

  // Salvar nível de estresse
  async function updateStress(id, level) {
    const updated = tasks.map(t =>
      t.id === id ? { ...t, stress: level } : t
    );

    setTasks(updated);
    await saveTasks(updated);
  }

  // Agrupar por dias
  const grouped = tasks.reduce((acc, task) => {
    const day = task.date.split(" ")[0];
    if (!acc[day]) acc[day] = [];
    acc[day].push(task);
    return acc;
  }, {});

  const days = Object.keys(grouped);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📅 Histórico Diário</Text>

      <FlatList
        data={days}
        keyExtractor={(day) => day}
        renderItem={({ item: day }) => (
          <View style={styles.dayBlock}>
            <Text style={styles.dayTitle}>{day}</Text>

            {grouped[day].map((task) => (
              <View key={task.id} style={styles.taskRow}>
                <View style={[
                    styles.dot,
                    { backgroundColor: getCategoryColor(task.category) }
                ]} />

                <View style={{ flex: 1 }}>
                  <Text style={styles.taskTitle}>{task.title}</Text>
                  <Text style={styles.taskInfo}>
                    {CATEGORY_LABELS[task.category]} • {task.done ? "Concluída" : "Pendente"}
                  </Text>

                  {/* 🔵 Seletor de estresse só se concluída */}
                  {task.done && (
                    <View style={styles.stressRow}>
                      {[0, 1, 2, 3, 4, 5].map(level => (
                        <TouchableOpacity
                          key={level}
                          style={[
                            styles.stressBubble,
                            task.stress === level && { backgroundColor: getStressColor(level) }
                          ]}
                          onPress={() => updateStress(task.id, level)}
                        >
                          <Text style={{
                            color: task.stress === level ? "#fff" : "#333"
                          }}>
                            {level}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhuma atividade ainda...</Text>}
      />
    </View>
  );
}

/* CORES */
function getCategoryColor(cat) {
  return {
    work: "#1A73E8",
    family: "#34A853",
    study: "#8E44AD",
    health: "#E91E63",
    other: "#FBBC05",
  }[cat];
}

function getStressColor(level) {
  if (level <= 1) return "#34A853";
  if (level <= 3) return "#FBBC05";
  return "#E53935";
}

/* ESTILOS */
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#F4F8FF" },

  header: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
    color: "#1A2E66",
  },

  dayBlock: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    elevation: 2,
  },

  dayTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1A2E66",
  },

  taskRow: {
    flexDirection: "row",
    marginBottom: 12,
    alignItems: "flex-start",
  },

  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
    marginTop: 4,
  },

  taskTitle: {
    fontSize: 15,
    fontWeight: "600",
  },

  taskInfo: {
    fontSize: 13,
    color: "#666",
    marginBottom: 6,
  },

  /* 🔵 ESTRESSE */
  stressRow: {
    flexDirection: "row",
    marginTop: 6,
  },

  stressBubble: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 6,
  },

  empty: {
    textAlign: "center",
    marginTop: 30,
    color: "#777",
  },
});
