import { icons } from "@/constants/icons";
import { useRouter } from "expo-router";
import React from "react";
import { View, Image, TextInput } from "react-native";

interface Props {
  placeholder: string;
  onPress?: () => void;
  value?: string;
  onChangeText?: (text: string) => void;
}

const SearchBar = ({ placeholder, onPress, value, onChangeText }: Props) => {
  return (
    <View className="flex-row items-center rounded-full px-5 py-4 bg-dark-200">
      <Image
        source={icons.search}
        className="size-5"
        resizeMode="contain"
        tintColor={"#ab8bff"}
      />
      <TextInput
        value={value}
        onPress={onPress}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={"#ab8bff"}
        className="flex-1 text-white ml-2"
      ></TextInput>
    </View>
  );
};

export default SearchBar;
