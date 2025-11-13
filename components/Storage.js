import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

const STORAGE_KEYS = {
  TASKS: "tasks_data",
  XP: "xp_data",
};

// 🔵 STORAGE UNIVERSAL (WEB + MOBILE)
const StorageCore = {
  async get(key) {
    try {
      if (Platform.OS === "web") {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : null;
      }
      const value = await AsyncStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (e) {
      console.log("Erro ao ler Storage:", e);
      return null;
    }
  },

  async set(key, value) {
    try {
      const json = JSON.stringify(value);
      if (Platform.OS === "web") {
        localStorage.setItem(key, json);
      } else {
        await AsyncStorage.setItem(key, json);
      }
    } catch (e) {
      console.log("Erro ao salvar Storage:", e);
    }
  },

  async remove(key) {
    try {
      if (Platform.OS === "web") {
        localStorage.removeItem(key);
      } else {
        await AsyncStorage.removeItem(key);
      }
    } catch (e) {
      console.log("Erro ao remover Storage:", e);
    }
  }
};

//
// ====================================
// 🔵 FUNÇÕES DE TAREFAS
// ====================================
//

export async function loadTasks() {
  return (await StorageCore.get(STORAGE_KEYS.TASKS)) || [];
}

export async function saveTasks(tasks) {
  return await StorageCore.set(STORAGE_KEYS.TASKS, tasks);
}

export async function clearTasks() {
  return await StorageCore.remove(STORAGE_KEYS.TASKS);
}

//
// ====================================
// 🔵 FUNÇÕES DE XP
// ====================================
//

export async function loadXP() {
  return (await StorageCore.get(STORAGE_KEYS.XP)) || 0;
}

export async function saveXP(xp) {
  return await StorageCore.set(STORAGE_KEYS.XP, xp);
}

//
// ====================================
// 🔵 FUNÇÃO DE ESTRESSE (salva na própria tarefa)
// ====================================
//

export async function updateTaskStress(taskId, stressLevel) {
  const tasks = await loadTasks();
  const updated = tasks.map(t =>
    t.id === taskId ? { ...t, stress: stressLevel } : t
  );
  await saveTasks(updated);
  return updated;
}
