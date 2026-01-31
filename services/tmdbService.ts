const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export interface ChannelDescription {
  id: number;
  name: string;
  description?: string;
}

export const fetchTrendingMovies = async () => {
  try {
    const response = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching TMDB data:", error);
    return [];
  }
};

export const fetchChannelContent = async (channelId: string) => {
  try {
    // Using 'with_genres' as a logic for "channels"
    const response = await fetch(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${channelId}`
    );
    if (!response.ok) throw new Error('Failed to fetch channel content');
    return await response.json();
  } catch (error) {
    console.error("Error in fetchChannelContent:", error);
    return { results: [] };
  }
};

export const getImageUrl = (path: string) => {
  if (!path) return 'https://via.placeholder.com/500x750?text=No+Image';
  return `https://image.tmdb.org/t/p/w500${path}`;
};