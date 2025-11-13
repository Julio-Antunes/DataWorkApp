import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 DataWork</Text>
      <Text style={styles.subtitle}>
        Seu painel inteligente de produtividade.  
        Organize tarefas, acompanhe progresso e evolua diariamente.
      </Text>

      {/* BOTÃO 1 */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AddTask")}
      >
        <Text style={styles.buttonText}>+ Inserir Tarefa</Text>
      </TouchableOpacity>

      {/* BOTÃO 2 */}
      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={() => navigation.navigate("Dashboard")}
      >
        <Text style={[styles.buttonText, { color: "#1A73E8" }]}>
          Ir ao Dashboard
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F8FF",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1A2E66",
    marginBottom: 10,
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    fontSize: 16,
    marginBottom: 30,
    lineHeight: 22,
  },

  button: {
    backgroundColor: "#1A73E8",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 12,
    width: "80%",
    alignItems: "center",
  },

  secondaryButton: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#1A73E8",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
