import { Ionicons } from "@expo/vector-icons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useEffect, useState } from "react";
import illustration from "../assets/illustration.png";
import { Keyboard } from "react-native";
import {
  Text,
  TextInput,
  View,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  FlatList,
} from "react-native";
import { API_URL } from "../config/api";

export default function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMovie = async () => {
    Keyboard.dismiss();
    setMovies([]);
    setError(null);
    let adjustedQuery;

    if (query.includes(" ")) {
      adjustedQuery = query.replace(" ", "+").trim();
    }

    try {
      setLoading(true);
      const respone = await fetch(
        `${API_URL}/api/search/movies?q=${adjustedQuery}`
      );
      const data = await respone.json();
      if (data) {
        setMovies(data);
      }

      setLoading(false);
      // console.log(data[0]);
    } catch (error) {
      setError({ message: "Failed to fetch movies. Please try again." });
      setLoading(false);
      console.error("Error fetching movies:", error);
    }
  };

  function clear() {
    setMovies([]);
    setQuery("");
  }

  return (
    <View className="flex-1 bg-neutral-800 px-4 pt-12">
      {/* Page Title */}
      <Text className="text-gray-100 text-3xl font-bold mb-6">Search</Text>

      <View className="bg-neutral-800 rounded-xl px-4 mb-6 border border-neutral-700 h-14">
        <TextInput
          placeholder="Search for movies..."
          placeholderTextColor="#9ca3af"
          value={query}
          onChangeText={(text) => setQuery(text)}
          className="text-gray-100 text-base h-full  py-3"
        />
        {movies.length <= 0 && query != "" ? (
          <TouchableOpacity
            className="flex items-center justify-center bg-none rounded-md absolute right-1 h-full"
            onPress={fetchMovie}
          >
            <Ionicons
              name="search"
              size={20}
              color={"#9ca3af"}
              className="my-auto p-3"
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            className="flex items-center justify-center bg-none rounded-md absolute right-1 h-full"
            onPress={clear}
          >
            <MaterialIcons
              name="cancel"
              size={20}
              color="#9ca3af"
              className="my-auto p-3"
            />
          </TouchableOpacity>
        )}
      </View>

      {!error && movies.length === 0 && !loading && (
        <View className="flex-1 items-center justify-center opacity-90">
          <Image
            source={illustration} // add any illustration you like
            className="w-64 h-64 mb-6 opacity-80"
            resizeMode="contain"
          />

          <Text className="text-gray-300 text-xl font-semibold mb-2">
            Search for a movie
          </Text>
          <Text className="text-gray-400 text-center px-10">
            Type a movie name above to explore top results instantly.
          </Text>
        </View>
      )}
      {loading && (
        <View className="flex-1 justify-center items-center bg-neutral-800">
          <ActivityIndicator size="large" color="#d1d5db" />
        </View>
      )}
      {movies.length > 0 && (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View className="w-full bg-neutral-800 rounded-2xl overflow-hidden shadow-lg mb-4">
              <Image
                source={{
                  uri: `https://image.tmdb.org/t/p/w780${item.backdrop_path}`,
                }}
                className="w-full h-48"
                resizeMode="cover"
              />

              <View className="p-4">
                <Text
                  numberOfLines={2}
                  className="text-gray-100 text-lg font-semibold mb-3"
                >
                  {item.title}
                </Text>

                {/* Rating Box */}
                <View className="flex-row items-center bg-white/10 px-4 py-2 rounded-xl self-start backdrop-blur-md border border-white/10">
                  <Text className="text-green-300 text-xl font-bold mr-1">
                    {Math.round(item.vote_average * 10) / 10}
                  </Text>
                  <Text className="text-gray-300 text-base">/ 10</Text>
                </View>
              </View>
            </View>
          )}
        />
      )}

      {error && (
        <View className="flex-1 items-center justify-center">
          <Text className="text-gray-400 text-lg">{Error.message}</Text>
        </View>
      )}
    </View>
  );
}

// import { Ionicons } from "@expo/vector-icons";
// import { useEffect, useState } from "react";
// import {
//   Button,
//   ScrollView,
//   Text,
//   TextInput,
//   View,
//   Alert,
//   TouchableOpacity,
//   ActivityIndicator,
//   Image,
// } from "react-native";
// import { API_URL } from "../config/api";

// export default function Search() {
//   const [query, setQuery] = useState("");
//   const [movies, setMovies] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const fetchMovie = async () => {
//     let adjustedQuery = query.trim();

//     if (query.includes(" ")) {
//       adjustedQuery = query.replace(" ", "+");
//     }

//     try {
//       setLoading(true);
//       const respone = await fetch(`${API_URL}/api/search/movies?q=${query}`);
//       const data = await respone.json();
//       setMovies(data);
//       setLoading(false);
//       // console.log(data[0]);
//     } catch (error) {
//       console.error("Error fetching movies:", error);
//     }
//   };

//   function clear() {
//     setMovies([]);
//     setQuery("");
//   }

//   return (
//     <View className="bg-neutral-800 flex-1">
//       <ScrollView className="mt-20 px-4">
//         <View className="flex flex-row w-full relative mb-10">
//           <TextInput
//             className="flex-1 border-gray-400 border-2 h-14 rounded-md text-gray-300 p-3 flex"
//             onChangeText={(text) => setQuery(text)}
//             value={query}
//           ></TextInput>
//           <TouchableOpacity
//             className="flex items-center justify-center bg-none rounded-md absolute right-1 h-full"
//             onPress={fetchMovie}
//           >
//             <Ionicons
//               name="search"
//               size={20}
//               color={"#9ca3af"}
//               className="p-3"
//             />
//           </TouchableOpacity>
//         </View>
//         {loading && (
//           <View className="flex-1 justify-center items-center bg-neutral-800">
//             <ActivityIndicator size="large" color="#d1d5db" />
//           </View>
//         )}
//         {movies.length > 0 ? (
//           <Text className="font-bold text-gray-300 text-4xl mb-5 text-center">
//             Found {movies.length} results
//           </Text>
//         ) : null}
//         {movies &&
//           movies.map((item) => (
//             <View
//               key={item.id.toString()}
//               className="flex flex-row gap-4 w-full"
//             >
//               <Image
//                 className="w-20 h-20 rounded-md mb-3 shadow-md bg-neutral-700"
//                 source={{
//                   uri: `https://image.tmdb.org/t/p/w780/${item.backdrop_path}`,
//                 }}
//               />
//               <Text className="text-lg font-semibold mb-6 text-gray-300 w-[0%]">
//                 {item.title}
//               </Text>
//             </View>
//           ))}
//       </ScrollView>
//     </View>
//   );
// }
