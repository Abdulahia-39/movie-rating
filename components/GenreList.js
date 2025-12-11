import { Text, View } from "react-native";
import Genre from "./Genre";

export default function Search({ label, genre }) {
  return (
    <View className="mb-20">
      <View className="flex-row items-center mb-5 mt-4">
        <View className="w-2 h-8 bg-red-500 rounded-full mr-3" />
        <Text className="text-3xl font-bold text-gray-100">{label}</Text>
      </View>
      <Genre genre={genre} />
    </View>
  );
}
