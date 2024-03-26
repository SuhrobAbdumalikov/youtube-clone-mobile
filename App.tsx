import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { TabNavigation } from "./src/navigation/tab.navigation";
import { View } from "react-native";

export default function App() {
  return (
    <NavigationContainer>
      <View className="flex-1">
        <TabNavigation />
        <StatusBar style="light" />
      </View>
    </NavigationContainer>
  );
}
