import { Text, View } from "react-native";
import { Props } from "./types";
import React from "react";

export const FilterCard: React.FC<Props> = ({
  title,
  icon,
  isIconHave = false,
}) => {
  return (
    <View className="bg-black-300 rounded-lg py-2 px-3 mr-3">
      {isIconHave ? icon : <Text className="text-white">{title}</Text>}
    </View>
  );
};
