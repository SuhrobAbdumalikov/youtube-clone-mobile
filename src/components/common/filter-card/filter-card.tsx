import { Text, View } from "react-native";
import { Props } from "./types";
import React from "react";

export const FilterCard: React.FC<Props> = ({ title }): any => {
  <View className="bg-black-300">
    <Text className="text-white">{title}</Text>
  </View>;
};
