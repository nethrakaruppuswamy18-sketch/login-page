export interface Movie {
  id: string;
  title: string;
  category: "Trending Now" | "Popular on Stream" | "Critically Acclaimed" | "New Releases" | "Watch Again";
  thumbnail: string;
  ratingCustom: string;
  year: number;
  duration: string;
  matchPercentage: number;
  description: string;
  genres: string[];
}

export type ActiveTab = "home" | "movies" | "series" | "my-list";

export interface UserSession {
  email: string;
  isLoggedIn: boolean;
}

export interface ValidationError {
  email?: string;
  password?: string;
  general?: string;
}
