import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { TabNavigation } from "./src/navigation/tab.navigation";

export default function App() {
  return (
    <NavigationContainer>
      <TabNavigation />
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
