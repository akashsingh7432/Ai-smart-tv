import { ChannelInfo } from './types';

// This is the base URL for TMDB images - we'll use this in our components
export const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/original";

export const CHANNELS: ChannelInfo[] = [
  {
    id: 1,
    name: "Gemini Trending",
    category: "Movies",
    description: "Real-time trending movies curated by Gemini from TMDB data.",
    image: "" // We will fill this dynamically from the API
  },
  {
    id: 2,
    name: "Action Hub",
    category: "Action",
    description: "High-octane blockbusters and explosive cinematic experiences.",
    image: "" 
  },
  {
    id: 3,
    name: "Sci-Fi Universe",
    category: "Sci-Fi",
    description: "Exploring the boundaries of technology and space through film.",
    image: ""
  },
  {
    id: 4,
    name: "Documentary Earth",
    category: "Documentary",
    description: "Deep dives into the wonders of the real world and human history.",
    image: ""
  },
  {
    id: 5,
    name: "Animation Station",
    category: "Animation",
    description: "The best animated features from around the globe.",
    image: ""
  }
];

export const MAX_CHANNELS = CHANNELS.length;
export const MAX_VOLUME = 100;