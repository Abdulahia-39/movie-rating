import { Text, View, Image } from "react-native";

export default function TopRated({ item }) {
  return (
    <View className="w-64 mr-4 bg-neutral-900 rounded-2xl overflow-hidden shadow-lg">
      {/* Image */}
      <Image
        source={{
          uri: `https://image.tmdb.org/t/p/w780${item.backdrop_path}`,
        }}
        className="w-full h-48"
        resizeMode="cover"
      />

      {/* Content */}
      <View className="p-4">
        {/* Title */}
        <Text
          numberOfLines={2}
          className="text-gray-100 text-lg font-semibold mb-3 text-center"
        >
          {item.title}
        </Text>

        {/* ⭐ Rating Box */}
        <View className="flex-row items-center bg-white/10 px-4 py-2 rounded-xl self-center backdrop-blur-md border border-white/10">
          <Text className="text-green-300 text-xl font-bold mr-1">
            {Math.round(item.vote_average * 10) / 10}
          </Text>
          <Text className="text-gray-300 text-base">/ 10</Text>
        </View>
      </View>
    </View>
  );
}
