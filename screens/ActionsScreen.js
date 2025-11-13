import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { clearTasks, loadTasks } from "../components/Storage";

const CATEGORY_LABELS = {
  work: "Trabalho",
  family: "Família",
  study: "Estudo",
  health: "Saúde",
  other: "Outro",
};

export default function ActionsScreen() {
  const [tasks, setTasks] = useState([]);

  useFocusEffect(
    useCallback(() => {
      async function load() {
        const saved = await loadTasks();
        setTasks(saved || []);
      }
      load();
    }, [])
  );

  const done = tasks.filter(t => t.done).length;
  const pending = tasks.length - done;

  // Categoria mais realizada
  const categoryCount = {};
  tasks.forEach(t => {
    categoryCount[t.category] = (categoryCount[t.category] || 0) + 1;
  });

  const topCategory =
    Object.keys(categoryCount).length > 0
      ? Object.keys(categoryCount).reduce((a, b) =>
          categoryCount[a] > categoryCount[b] ? a : b
        )
      : null;

  // Score simples de produtividade
  const score =
    tasks.length === 0 ? 0 : Math.round((done / tasks.length) * 100);

  // =====================================================
  // 🔥 ESTRESSE MÉDIO DAS TAREFAS CONCLUÍDAS
  // =====================================================
  const completedTasks = tasks.filter(t => t.done && t.stress !== undefined);

  const stressAvg =
    completedTasks.length === 0
      ? 0
      : Math.round(
          completedTasks.reduce((sum, t) => sum + (t.stress || 0), 0) /
            completedTasks.length
        );

  function stressLabel() {
    if (stressAvg <= 1) return "Muito Baixo 😎";
    if (stressAvg <= 3) return "Moderado 🙂";
    return "Alto 😣";
  }

  function stressAdvice() {
    if (completedTasks.length === 0)
      return "Nenhum dado de estresse ainda. Complete uma tarefa e registre o nível.";

    if (stressAvg <= 1)
      return "Excelente! Seu nível de estresse está muito baixo. Continue assim!";
    if (stressAvg <= 3)
      return "Bom trabalho! Seu estresse está controlado. Mantenha pausas regulares.";
    return "Atenção! Seu estresse está alto. Tire pausas e cuide da saúde mental.";
  }

  // =====================================================
  // 🔥 Sugestões antigas (mantidas)
  // =====================================================
  function getSuggestion() {
    if (tasks.length === 0) return "Nenhuma tarefa ainda. Adicione algo para começar seu progresso!";

    if (score === 100) return "Perfeito! Você concluiu tudo. Ótimo ritmo! 🎉";

    if (score >= 70) return "Ótimo trabalho! Continue assim e finalize o restante para fechar o dia com chave de ouro!";

    if (score >= 40)
      return "Bom progresso, mas você pode melhorar. Foque nas tarefas que demandam menos tempo para ganhar ritmo.";

    return "Produtividade baixa hoje. Tente começar com algo simples para pegar embalo.";
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>⚡ Ações de Melhoria</Text>

      {/* SCORE CARD */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Produtividade Geral</Text>
        <Text style={styles.score}>{score}%</Text>
        <Text style={styles.subText}>
          {done} concluídas • {pending} pendentes
        </Text>
      </View>

      {/* CATEGORIA MAIS REALIZADA */}
      {topCategory && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Área mais ativa</Text>
          <Text style={styles.highlight}>
            {CATEGORY_LABELS[topCategory]}
          </Text>
          <Text style={styles.subText}>
            {categoryCount[topCategory]} atividades
          </Text>
        </View>
      )}

      {/* 🔥 NOVO CARD — NÍVEL DE ESTRESSE */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Nível de Estresse</Text>
        <Text style={styles.stressLevel}>{stressLabel()}</Text>
        <Text style={styles.subText}>Média: {stressAvg}/5</Text>
      </View>

      {/* 🔥 NOVO CARD — RECOMENDAÇÃO POR ESTRESSE */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Bem-estar emocional</Text>
        <Text style={styles.suggestion}>{stressAdvice()}</Text>
      </View>

      {/* SUGESTÕES (mantidas) */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Recomendação de hoje</Text>
        <Text style={styles.suggestion}>{getSuggestion()}</Text>
      </View>

      {/* LISTA DE DICAS FIXAS */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Dicas práticas</Text>
        <Text style={styles.bullet}>• Priorize 3 tarefas importantes</Text>
        <Text style={styles.bullet}>• Use pomodoros de 25min</Text>
        <Text style={styles.bullet}>• Evite multitarefa</Text>
        <Text style={styles.bullet}>• Faça pausas curtas a cada hora</Text>
      </View>

      {/* BOTÃO DE LIMPAR */}
      <TouchableOpacity
        style={styles.clearButton}
        onPress={async () => {
          await clearTasks();
          setTasks([]);
        }}
      >
        <Text style={styles.clearText}>🗑 Limpar histórico (apaga tudo)</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ======================
     ESTILOS
====================== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F4F8FF",
  },

  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1A2E66",
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1A2E66",
    marginBottom: 6,
  },

  score: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#34A853",
    textAlign: "center",
    marginBottom: 4,
  },

  subText: {
    textAlign: "center",
    fontSize: 14,
    color: "#555",
  },

  highlight: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1A73E8",
    textAlign: "center",
  },

  suggestion: {
    fontSize: 16,
    color: "#444",
    marginTop: 8,
  },

  bullet: {
    fontSize: 15,
    color: "#333",
    marginBottom: 4,
  },

  /* 🔥 Estresse */
  stressLevel: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 6,
    color: "#E53935",
  },

  clearButton: {
    marginTop: 20,
    backgroundColor: "#E53935",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  clearText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
