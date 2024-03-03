import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Home, Library, Shorts, Subscription } from "../screens";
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
              ? require("../../assets/icons/home-fill.png")
              : require("../../assets/icons/home.png");
          } else if (route.name === "Shorts") {
            image_path = focused
              ? require("../../assets/icons/shorts-fill.png")
              : require("../../assets/icons/shorts.png");
          } else if (route.name === "Subscription") {
            image_path = focused
              ? require("../../assets/icons/subscription-fill.png")
              : require("../../assets/icons/subscription.png");
          } else if (route.name === "Library") {
            image_path = focused
              ? require("../../assets/icons/library-fill.png")
              : require("../../assets/icons/library.png");
          }
          return (
            <Image style={{ width: 27, height: 27 }} source={image_path} />
          );
        },
        tabBarStyle: {
          backgroundColor: "#0F0F0F",
          borderTopColor: "#333",
          borderTopWidth: 1,
          paddingTop: 2,
          paddingBottom: 2,
        },
        tabBarLabelStyle: {
          fontSize: 11.5,
        },
        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: "white",
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Shorts" component={Shorts} />
      <Tab.Screen name="Subscription" component={Subscription} />
      <Tab.Screen name="Library" component={Library} />
    </Tab.Navigator>
  );
};
