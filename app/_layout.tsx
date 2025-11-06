import { COLORS } from "@/constants/colors";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerTitle: "FILMS",
        headerStyle: {
          backgroundColor: COLORS.background,
        },
        headerTitleStyle: {
          color: "white",
          fontWeight: "bold",
          padding: 12,
        },
        tabBarStyle: {
          backgroundColor: COLORS.background,
          borderTopColor: COLORS.text,
          borderTopWidth: 1,
        },
        tabBarActiveTintColor: COLORS.text,
        tabBarInactiveTintColor: COLORS.inactive,
      }}
    >
      <Tabs.Screen
        name="film"
        options={{
          tabBarIcon: ({ color }) => <MaterialIcons name="tab" color={color} />,
        }}
      />
      <Tabs.Screen
        name="favorite"
        options={{
          tabBarIcon: ({ color }) => <MaterialIcons name="tab" color={color} />,
        }}
      />
      <Tabs.Screen
        name="people"
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="favorite-outline" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
