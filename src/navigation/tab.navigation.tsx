import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Home, Shorts } from "../screens";
import { HomeFillIcon, HomeIcon } from "../icons";
import { Image } from "react-native";

const Tab = createBottomTabNavigator();

export const TabNavigation = () => {
  return (
    <Tab.Navigator
      initialRouteName="home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused }) => {
          let image_path;
          if (route.name === "Home") {
            image_path = focused
              ? require("../../assets/icons/home-fill.svg")
              : require("../../assets/icons/home.svg");
          } else if (route.name === "Shorts") {
            image_path = focused
              ? require("../../assets/icons/shorts-fill.svg")
              : require("../../assets/icons/shorts.svg");
          }
          return (
            <Image style={{ width: 30, height: 30 }} source={image_path} />
          );
        },
        tabBarStyle: {
          backgroundColor: "#333",
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Shorts" component={Shorts} />
    </Tab.Navigator>
  );
};
