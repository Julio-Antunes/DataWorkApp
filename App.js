import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import "react-native-gesture-handler";

import ActionsScreen from "./screens/ActionsScreen";
import AddTaskScreen from "./screens/AddTaskScreen";
import DashboardScreen from "./screens/DashboardScreen";
import HistoryScreen from "./screens/HistoryScreen";
import WelcomeScreen from "./screens/WelcomeScreen";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerShown: true,
        }}
      >
        <Tab.Screen
          name="Welcome"
          component={WelcomeScreen}
        />

        <Tab.Screen
          name="AddTask"
          component={AddTaskScreen}
          options={{ title: "Inserir Tarefa" }}
        />

        <Tab.Screen
          name="Dashboard"
          component={DashboardScreen}
        />

        <Tab.Screen
          name="History"
          component={HistoryScreen}
          options={{ title: "Histórico" }}
        />

        <Tab.Screen
          name="Actions"
          component={ActionsScreen}
          options={{ title: "Ações" }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
