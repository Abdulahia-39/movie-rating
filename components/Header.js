import { Text, View, ImageBackground } from "react-native";
import { BlurView } from "expo-blur";

export default function Header({ movie }) {
  const item = movie?.[1];
  if (!item) return null;

  return (
    <ImageBackground
      source={{ uri: `https://image.tmdb.org/t/p/w780${item.backdrop_path}` }}
      resizeMode="cover"
      className="w-full h-72 rounded-2xl overflow-hidden mb-2"
    >
      {/* Gradient Overlay */}

      {/* Bottom Content */}
      <BlurView
        intensity={25}
        tint="dark"
        className="absolute bottom-0 left-0 right-0 p-5"
      >
        <Text className="text-white text-3xl font-bold mb-1">Featured</Text>

        <Text className="text-gray-100 text-xl font-semibold mb-3">
          {item.title}
        </Text>

        {/* Rating Box */}
        <View className="flex-row items-center bg-white/10 px-4 py-2 rounded-xl self-start backdrop-blur-md border border-white/10">
          <Text className="text-green-300 text-xl font-bold mr-1">
            {Math.round(item.vote_average * 10) / 10}
          </Text>
          <Text className="text-gray-300 text-base">/ 10</Text>
        </View>
      </BlurView>
    </ImageBackground>
  );
}
