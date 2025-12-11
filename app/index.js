import {
  Text,
  View,
  Image,
  ScrollView,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { useEffect, useState } from "react";
// import Genre from "../components/Genre";
import GenreList from "../components/GenreList";
import { API_URL } from "../config/api";
import Header from "../components/Header";
import TopRated from "../components/TopRated";

export default function Home() {
  const [movie, setMovie] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${API_URL}/api/movies/top-rated`);
        const data = await response.json();
        setMovie(data);
        // console.log(movie[0].backdrop_path);
        setLoading(false);
        // console.log(data);
      } catch (error) {
        setLoading(false);
        console.error("Error fetching top-rated movies:", error);
      }
    };
    fetchMovies();
  }, []);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-neutral-800">
        <ActivityIndicator size="large" color="#d1d5db" />
      </View>
    );
  }

  return (
    <View className="bg-neutral-800 flex-1">
      <ScrollView
        className="flex-1 mt-10 px-4"
        contentContainerStyle={{ paddingBottom: 250 }}
      >
        <Header movie={movie} />

        <View className="my-20">
          <View className="flex-row items-center mb-5 mt-4">
            <View className="w-2 h-8 bg-red-500 rounded-full mr-3" />
            <Text className="text-3xl font-bold text-gray-100">Top Rated</Text>
          </View>
          <FlatList
            data={movie}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ paddingHorizontal: 12 }}
            renderItem={({ item }) => <TopRated item={item} />}
          />
        </View>
        {/* Genre Lists */}
        <GenreList label="Top Crime" genre="crime" />

        <GenreList label="Top Action" genre="action" />

        <GenreList label="Top Comedy" genre="comedy" />

        <GenreList label="Top Adventure" genre="adventure" />
      </ScrollView>
    </View>
  );
}

{
  /* <Image
            source={{
              uri: `https://image.tmdb.org/t/p/w780/${movie[0]?.backdrop_path}`,
            }}
            className="w-[75%] h-80 rounded-md mb-3 shadow-md"
          /> */
}
