export const TMDB_CONFIG = {
  Base_URL: "https://api.themoviedb.org/3/",
  API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`,
  },
};

export const fetchMovies = async ({ query }: { query: string }) => {
  let endpoint = query
    ? `${TMDB_CONFIG.Base_URL}/search/movie?query=${encodeURI(query)}`
    : `${TMDB_CONFIG.Base_URL}/discover/movie?sort_by=popularity.desc`;
  try {
    const response = await fetch(endpoint, {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    });
    const data = await response.json();
    return data?.results;
  } catch (error) {
    console.log(error);
  }
};
