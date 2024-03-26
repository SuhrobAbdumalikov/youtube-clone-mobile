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
import { FilterCard, VideCard } from "../../components/common";

export const Home = () => {
  const [isNotificationOn, setIsNotificationOn] = useState<boolean>(true);
  return (
    <View className="flex-1 bg-black-600 pt-12 px-3">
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
          <Image
            source={require("../../../assets/icons/cast.png")}
            className="w-6 h-6"
          />
          <TouchableOpacity
            onPress={() => setIsNotificationOn((prev) => !prev)}
          >
            {isNotificationOn ? (
              <Image
                source={require("../../../assets/icons/notification.png")}
                className="w-6 h-6"
              />
            ) : (
              <Image
                source={require("../../../assets/icons/notification-off.png")}
                className="w-6 h-6"
              />
            )}
          </TouchableOpacity>
          <Image
            source={require("../../../assets/icons/search.png")}
            className="w-6 h-6"
          />
          <View className="w-9 h-9 rounded-full bg-black-100" />
        </View>
      </SafeAreaView>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="mt-3">
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={FILTER_DATA}
            renderItem={({ item }) => (
              <FilterCard
                title={item.title && item.title}
                isIconHave={item.icon !== "" ? true : false}
                icon={
                  <Image
                    source={require("../../../assets/icons/explore.png")}
                    className="w-6 h-6"
                  />
                }
              />
            )}
            keyExtractor={(item) => String(item.id)}
          />
        </View>
        <VideCard
          title="Config 2022 Opening Keynote - Dylan Field"
          tag="Figma"
          days="5 days ago"
          views="400K"
          duration="7:40"
        />
      </ScrollView>
    </View>
  );
};
