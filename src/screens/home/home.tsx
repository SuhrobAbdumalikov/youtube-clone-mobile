import {
  Image,
  SafeAreaView,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from "react-native";
import { useState } from "react";
import { FILTER_DATA } from "../../constants";
import { FilterCard } from "../../components/common";

export const Home = () => {
  const [isNotificationOn, setIsNotificationOn] = useState<boolean>(true);
  return (
    <View className="flex-1 bg-black-600 pt-12 px-5">
      <SafeAreaView className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-1">
          <Image
            source={require("../../../assets/icons/logo.png")}
            className="h-7 w-10"
          />
          <Text className="text-white text-xl font-semibold tracking-tighter">
            YouTube
          </Text>
        </View>
        <View className="flex-row items-center gap-2">
          <Image source={require("../../../assets/icons/cast.png")} />
          <TouchableOpacity
            onPress={() => setIsNotificationOn((prev) => !prev)}
          >
            {isNotificationOn ? (
              <Image
                source={require("../../../assets/icons/notification.png")}
              />
            ) : (
              <Image
                source={require("../../../assets/icons/notification-off.png")}
                className="w-6 h-6"
              />
            )}
          </TouchableOpacity>
          <Image source={require("../../../assets/icons/search.png")} />
          <View className="w-9 h-9 rounded-full bg-black-100" />
        </View>
      </SafeAreaView>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="mt-3">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="flex-row gap-4"
          >
            <View className="bg-black-300 rounded-lg py-2 px-3">
              <Text className="text-white">All</Text>
            </View>
            <View className="bg-black-300 rounded-lg py-2 px-3">
              <Text className="text-white">Movies</Text>
            </View>
            <View className="bg-black-300 rounded-lg py-2 px-3">
              <Text className="text-white">Music</Text>
            </View>
            <View className="bg-black-300 rounded-lg py-2 px-3">
              <Text className="text-white">Television series</Text>
            </View>
            <View className="bg-black-300 rounded-lg py-2 px-3">
              <Text className="text-white">Gaming</Text>
            </View>
            <View className="bg-black-300 rounded-lg py-2 px-3">
              <Text className="text-white">Live</Text>
            </View>
            <View className="bg-black-300 rounded-lg py-2 px-3">
              <Text className="text-white">Cartoons</Text>
            </View>
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
};
