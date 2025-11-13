import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => onToggle(task.id)} style={{ flex: 1 }}>
        <Text style={[styles.title, task.done && styles.done]}>{task.title}</Text>
        <Text style={styles.meta}>{task.date}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => onDelete(task.id)} style={styles.delBtn}>
        <Text style={{ color: "white" }}>X</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", padding: 12, alignItems: "center", borderBottomWidth: 1, borderColor: "#eee" },
  title: { fontSize: 16 },
  done: { textDecorationLine: "line-through", color: "#999" },
  meta: { fontSize: 12, color: "#666" },
  delBtn: { backgroundColor: "#c33", padding: 8, borderRadius: 6, marginLeft: 8 }
});
