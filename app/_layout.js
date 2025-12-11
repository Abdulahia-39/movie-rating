import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

import "../global.css";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarStyle: { backgroundColor: "#262626" },
        tabBarActiveTintColor: "#d1d5db",
        headerStyle: { backgroundColor: "#262626" },
        headerTitleStyle: { color: "#d1d5db" },
        headerTitle: "Movie Database",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarLabel: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={"#d1d5db"} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarLabel: "Search",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" size={size} color={"#d1d5db"} />
          ),
        }}
      />
    </Tabs>
  );
}
