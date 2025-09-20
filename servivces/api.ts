export const TMDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
     accept: 'application/json',
     Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
   }
}

export const fetchMovies = async ({query, page}: {query?: string, page?: number}) => {
    const endpoint = query
    ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMDB_CONFIG.BASE_URL}/discover/movie?page=${page}&sort_by=popularity.desc`;
    const response = await fetch(endpoint, {
        method: 'GET',
        headers: TMDB_CONFIG.headers
    });

    if (!response.ok) {
        //@ts-ignore
        throw new Error("Faild to fetch movies", response.statusText);        
    }
    const data = await response.json()
    console.log(data.total_pages)
    console.log(data.total_results)
    //console.log(data.results)
    return data.results;
}

export const fetchMovieDetails = async (movieId: string): Promise<MovieDetails> => {
    try {
        const response = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`,
            {
                method: 'GET',
                headers: TMDB_CONFIG.headers
            }
        )
        if (!response.ok) throw new Error("Fail to fetch movie detail");
        const data = await response.json()
        console.log(data.poster_paht)
        return data                
    } catch (error) {
        console.log(error)
        throw error        
    }    
}

// const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlMDZhZmJhMmE4YzIxNTRjOWQxYTRlNjgzYzFhZGY2MSIsIm5iZiI6MTc1MzkzNTE0MS43MSwic3ViIjoiNjg4YWVkMjUwNjg1MWJiMGE3OTQ4ODU1Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.xOLcSvdZTzmZ22i_luI3-UnujsEJO12xB8XkwBS1p6c'
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));