import { useState, useEffect } from "react";
import { FlatList, View, Image, Text } from "react-native";

const genres = {
  action: 28,
  adventure: 12,
  animation: 16,
  comedy: 35,
  crime: 80,
  drama: 18,
};

export default function Genre({ genre }) {
  const [movies, setMovies] = useState([]);

  const genreId = genres[genre];

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch(
          `http://192.168.1.119:3000/api/movies/genre/${genreId}`
        );
        const data = await response.json();
        setMovies(data);
        // console.log(data);
      } catch (error) {
        console.error("Error fetching top-rated movies:", error);
      }
    };
    fetchMovies();
  }, []);

  return (
    <FlatList
      data={movies}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ paddingHorizontal: 12 }}
      renderItem={({ item }) => (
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
      )}
    />
  );
}
