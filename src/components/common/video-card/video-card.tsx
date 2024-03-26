import { Text, View, Image } from "react-native";
import { Props } from "./types";

export const VideCard: React.FC<Props> = ({
  title,
  days,
  duration,
  tag,
  views,
}) => {
  return (
    <View className="py-2">
      <View className="bg-black-100 w-full h-[210px] relative rounded-md">
        <View className="absolute bottom-2 right-2 bg-black-600 p-1 px-2 rounded-md">
          <Text className="text-white text-[13px]">{duration}</Text>
        </View>
      </View>
      <View className="flex-row items-start gap-2 py-2">
        <View className="w-9 h-9 rounded-full bg-black-100" />
        <View className="flex-col items-start">
          <View className="flex-row items-start">
            <Text className="text-white flex-wrap w-[312px]">{title}</Text>
            <Image
              source={require("../../../../assets/icons/more.png")}
              className="w-4 h-4"
            />
          </View>
          <View className="flex-row items-center gap-2">
            <Text className="text-white text-[12px] opacity-50">{tag}</Text>
            <Text className="text-white text-[12px] opacity-50">*</Text>
            <Text className="text-white text-[12px] opacity-50">
              {views} views
            </Text>
            <Text className="text-white text-[12px] opacity-50">*</Text>
            <Text className="text-white text-[12px] opacity-50">{days}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};
