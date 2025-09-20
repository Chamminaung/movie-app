import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import TrendingCard from "@/components/TrendingCard";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/servivces/api";
import { getTrendingMovies } from "@/servivces/appwrite";
import useFetch from "@/servivces/useFetch";
import { Link, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";

export default function Index() {
  const [page, setPage] = useState(1);  
  const router = useRouter()  
  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

    const fetchData = async () => {
      if (isLoading) return;
      setIsLoading(true);

      try {
        const response = await fetchMovies({page: page});

        setData([...data, ...response]);
        setPage((prev) => prev + 1);
      } catch (error) {
        console.error('Error fetching movies:', error);
      }
      setIsLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

// const { 
//     data: movies,
//     loading: moviesLoading,
//     error: moviesError,
//    } = useFetch(() => fetchMovies(
//     {query: ''}
//   ))

  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError
  } = useFetch(() => getTrendingMovies())

   

  return (
    <View className="flex-1 bg-primary">
      <Image
        source={images.bg}
        className="absolute w-full z-0"
      />
      <ScrollView 
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{minHeight: '100%', paddingBottom: 10}}
      >
        <Image 
          source={icons.logo}
          className="w-12 h-10 mt-20 mb-5 mx-auto"
        />
        {isLoading || trendingLoading ? (
          <ActivityIndicator 
            size='large'
            color='#0000ff'
            className="mt-10 self-center"
          />
        ) : trendingError ? (
          <Text className="text-lg text-white font-bold mt-5 mb-3">
            Error: {trendingError?.message}
          </Text>
        ) : (
          <View className="flex-1 mt-5">
          <SearchBar
            onPress={() => router.push('/(tabs)/search')}
            placeholder='Search For a movie'
          />
          {
            trendingMovies && (
              <View className="mt-10">
                <Text className="text-lg text-white font-bold mb-3">
                  Trending Movies
                </Text>
              </View>
          )}
          <>            
            <FlatList 
              horizontal
              showsHorizontalScrollIndicator={false}
              ItemSeparatorComponent={() => <View className="w-4"></View>}
              className="mb-4 mt-3"
              data={trendingMovies}
              renderItem={({item, index}) => (
                <TrendingCard movie={item} index={index} />
              )}
              keyExtractor={(item) => item.movie_id.toString()}
            />
            <Text className="text-lg text-white font-bold mt-5 mb-3"
            >Latest Movies</Text>
            <FlatList
              ListFooterComponent={isLoading ? <ActivityIndicator size="large" /> : null} 
              data={data}
              renderItem={({item}) => (
              <MovieCard 
                {...item}
            />
            )}
              keyExtractor={(item) => item.id.toString()}
              numColumns={3}
              columnWrapperStyle={{
                justifyContent: 'flex-start',
                gap: 20,
                paddingRight: 5,
                marginBottom: 10,
              }}
              className="mt-2 pb-32"
              scrollEnabled={false}
            />
          </>
        </View>
        )}        
      </ScrollView>
    </View>
  );
}
