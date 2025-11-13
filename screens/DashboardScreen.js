import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Svg, { Rect, Text as SvgText } from "react-native-svg";
import { loadTasks } from "../components/Storage";

// CATEGORIAS USADAS NO APP
const CATEGORIES = {
  work: { label: "Trabalho", color: "#1A73E8" },
  family: { label: "Família", color: "#34A853" },
  study: { label: "Estudo", color: "#8E44AD" },
  health: { label: "Saúde", color: "#E91E63" },
  other: { label: "Outro", color: "#FBBC05" },
};

export default function DashboardScreen() {
  const [tasks, setTasks] = useState([]);

  // 🔵 Sempre que a tela voltar a aparecer → recarrega os dados
  useFocusEffect(
    useCallback(() => {
      async function load() {
        const saved = await loadTasks();
        setTasks(saved || []);
      }
      load();
    }, [])
  );

  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  const pending = total - done;

  const percentDone = total === 0 ? 0 : Math.round((done / total) * 100);

  // Contagem por categoria
  const categoryCounts = {
    work: tasks.filter(t => t.category === "work").length,
    family: tasks.filter(t => t.category === "family").length,
    study: tasks.filter(t => t.category === "study").length,
    health: tasks.filter(t => t.category === "health").length,
    other: tasks.filter(t => t.category === "other").length,
  };

  // Últimas tarefas
  const recent = [...tasks].slice(0, 6);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📊 Dashboard</Text>

      {/* CARDS */}
      <View style={styles.cardRow}>
        <Card title="Total" value={total} color="#1A73E8" />
        <Card title="Concluídas" value={done} color="#34A853" />
        <Card title="Pendentes" value={pending} color="#FBBC05" />
      </View>

      {/* PROGRESSO */}
      <Text style={styles.sectionTitle}>Progresso Geral</Text>
      <Svg width="100%" height="90">
        <Rect x="20" y="40" width="80%" height="26" fill="#ddd" rx="12" />
        <Rect
          x="20"
          y="40"
          width={`${percentDone}%`}
          height="26"
          fill="#34A853"
          rx="12"
        />
        <SvgText x="20" y="30" fontSize="14" fill="black">
          {percentDone}% concluído ({done}/{total})
        </SvgText>
      </Svg>

      {/* CATEGORIAS */}
      <Text style={styles.sectionTitle}>Tarefas por Categoria</Text>

      {Object.keys(CATEGORIES).map(key => (
        <View key={key} style={styles.catRow}>
          <View
            style={[styles.catColor, { backgroundColor: CATEGORIES[key].color }]}
          />
          <Text style={styles.catLabel}>
            {CATEGORIES[key].label}: {categoryCounts[key]}
          </Text>
        </View>
      ))}

      {/* GRÁFICO HORIZONTAL */}
      <Svg width="100%" height="200" style={{ marginTop: 10 }}>
        {Object.keys(CATEGORIES).map((key, idx) => {
          const y = 20 + idx * 35;
          const value = categoryCounts[key] * 30;

          return (
            <>
              <SvgText x="20" y={y - 5} fontSize="14" fill="black">
                {CATEGORIES[key].label}
              </SvgText>

              <Rect
                x="20"
                y={y}
                width={value}
                height="20"
                rx="8"
                fill={CATEGORIES[key].color}
              />

              <SvgText x={value + 30} y={y + 15} fontSize="12">
                {categoryCounts[key]}
              </SvgText>
            </>
          );
        })}
      </Svg>

      {/* ÚLTIMAS ATIVIDADES */}
      <Text style={styles.sectionTitle}>Últimas Atividades</Text>

      {recent.length === 0 ? (
        <Text style={styles.empty}>Nenhuma tarefa registrada ainda</Text>
      ) : (
        recent.map(task => (
          <View key={task.id} style={styles.activityItem}>
            <View
              style={[
                styles.activityDot,
                { backgroundColor: CATEGORIES[task.category]?.color || "#777" },
              ]}
            />
            <View>
              <Text style={styles.activityTitle}>{task.title}</Text>
              <Text style={styles.activitySub}>{task.date}</Text>
            </View>
          </View>
        ))
      )}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

/* COMPONENTES */
function Card({ title, value, color }) {
  return (
    <View style={[styles.card, { backgroundColor: color }]}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardValue}>{value}</Text>
    </View>
  );
}

/* ESTILOS */
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#F4F8FF" },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1A2E66",
    textAlign: "center",
    marginBottom: 20,
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  card: {
    width: "32%",
    paddingVertical: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  cardTitle: { color: "#fff", fontSize: 16 },
  cardValue: { color: "#fff", fontSize: 28, fontWeight: "bold" },
  sectionTitle: {
    marginTop: 15,
    marginBottom: 10,
    fontSize: 20,
    fontWeight: "bold",
    color: "#1A2E66",
  },
  catRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  catColor: {
    width: 15,
    height: 15,
    borderRadius: 5,
    marginRight: 10,
  },
  catLabel: {
    fontSize: 16,
    color: "#333",
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  activityDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 10,
  },
  activityTitle: { fontSize: 16, fontWeight: "bold" },
  activitySub: { fontSize: 12, color: "#666" },
  empty: { marginTop: 20, textAlign: "center", color: "#777" },
});
