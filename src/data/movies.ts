import { Movie } from "../types";

export const MOVIES_DATABASE: Movie[] = [
  // Trending Now
  {
    id: "trending-1",
    title: "Apex Horizon",
    category: "Trending Now",
    thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=640&auto=format&fit=crop",
    ratingCustom: "PG-13",
    year: 2026,
    duration: "2h 14m",
    matchPercentage: 98,
    description: "In the neon-drenched skies of a high-altitude megacity, a rogue hover-pilot accepts one final, high-stakes flight that could rewrite geopolitical power forever.",
    genres: ["Sci-Fi", "Action", "Drama"]
  },
  {
    id: "trending-2",
    title: "Neon Whispers",
    category: "Trending Now",
    thumbnail: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=640&auto=format&fit=crop",
    ratingCustom: "R",
    year: 2025,
    duration: "1h 56m",
    matchPercentage: 95,
    description: "A brilliant cyber-detective uncovers a hidden code within a virtual sanctuary that threatens the cognitive freedom of a millions-strong digital populace.",
    genres: ["Thriller", "Noir", "Mystery"]
  },
  {
    id: "trending-3",
    title: "Echo Flight",
    category: "Trending Now",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=640&auto=format&fit=crop",
    ratingCustom: "PG",
    year: 2026,
    duration: "2h 02m",
    matchPercentage: 92,
    description: "When communication with a deep space relay station suddenly silent, an exploratory crew discovers an otherworldly resonance pattern shifting the stars.",
    genres: ["Cosmic", "Sci-Fi", "Adventure"]
  },

  // Popular on Stream
  {
    id: "popular-1",
    title: "Deep Current",
    category: "Popular on Stream",
    thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=640&auto=format&fit=crop",
    ratingCustom: "PG-13",
    year: 2025,
    duration: "2h 21m",
    matchPercentage: 97,
    description: "An elite oceanic research expedition gets trapped inside an uncharted underwater trench, unlocking an ancient bioluminescent secret older than history.",
    genres: ["Adventure", "Sci-Fi", "Suspense"]
  },
  {
    id: "popular-2",
    title: "The Velocity Protocol",
    category: "Popular on Stream",
    thumbnail: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=640&auto=format&fit=crop",
    ratingCustom: "R",
    year: 2026,
    duration: "1h 48m",
    matchPercentage: 94,
    description: "An international electric supercar racer is forced into an underground street competition spanning across central Europe's winding mountain passes.",
    genres: ["Action", "Thriller", "Racing"]
  },
  {
    id: "popular-3",
    title: "Sovereign Sky",
    category: "Popular on Stream",
    thumbnail: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=640&auto=format&fit=crop",
    ratingCustom: "PG",
    year: 2024,
    duration: "1h 39m",
    matchPercentage: 89,
    description: "Two resilient siblings embark on a perilous hot-air balloon quest above a vast, uninhabitable forest zone to locate a legendary mountain sanctuary.",
    genres: ["Family", "Adventure", "Fantasy"]
  },

  // Critically Acclaimed
  {
    id: "critics-1",
    title: "Aperture of Time",
    category: "Critically Acclaimed",
    thumbnail: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=640&auto=format&fit=crop",
    ratingCustom: "PG-13",
    year: 2024,
    duration: "2h 35m",
    matchPercentage: 99,
    description: "Winner of five stream choices, this deeply moving cinematic masterpiece chronicles three generations of clockmakers guarding a mystical temporal chamber.",
    genres: ["Drama", "Indie", "Fantasy"]
  },
  {
    id: "critics-2",
    title: "Luminescence",
    category: "Critically Acclaimed",
    thumbnail: "https://images.unsplash.com/photo-1500627869374-13cd993b1115?q=80&w=640&auto=format&fit=crop",
    ratingCustom: "G",
    year: 2025,
    duration: "1h 52m",
    matchPercentage: 96,
    description: "Visual poetry mapping the life cycle of a nomadic artist seeking high desert lightning storms to project her stunning holographic light sculptures.",
    genres: ["Art House", "Documentary", "Visual"]
  },
  {
    id: "critics-3",
    title: "Shadows of the Coastline",
    category: "Critically Acclaimed",
    thumbnail: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=640&auto=format&fit=crop",
    ratingCustom: "R",
    year: 2025,
    duration: "2h 08m",
    matchPercentage: 93,
    description: "An intricate psychological drama following a retired lighthouse keeper who begins finding washed-up letters dating back exactly one century.",
    genres: ["Psychological", "Drama", "Mystery"]
  },

  // New Releases
  {
    id: "new-1",
    title: "Chronogrid Zero",
    category: "New Releases",
    thumbnail: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=640&auto=format&fit=crop",
    ratingCustom: "PG-13",
    year: 2026,
    duration: "1h 59m",
    matchPercentage: 99,
    description: "Freshly added. A brilliant physicist constructs a prototype wrist device that loops the surrounding forty seconds, sparking a desperate flight through tactical defenses.",
    genres: ["Sci-Fi", "Action", "Thriller"]
  },
  {
    id: "new-2",
    title: "The Silent Peak",
    category: "New Releases",
    thumbnail: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=640&auto=format&fit=crop",
    ratingCustom: "PG-13",
    year: 2026,
    duration: "2h 11m",
    matchPercentage: 94,
    description: "When a seismic shift opens a hidden fissure inside a renowned Alpine summit, a courageous vulcanologist discovers a thriving subterranean eco-climate.",
    genres: ["Adventure", "Sci-Fi", "Environmental"]
  },
  {
    id: "new-3",
    title: "Codebreakers",
    category: "New Releases",
    thumbnail: "https://images.unsplash.com/photo-1510519138101-570d1dca3d66?q=80&w=640&auto=format&fit=crop",
    ratingCustom: "PG-13",
    year: 2026,
    duration: "1h 44m",
    matchPercentage: 91,
    description: "A fast-paced cyber thriller tracing three young security interns as they decode the world's most sophisticated defense firewall over one dramatic weekend.",
    genres: ["Thriller", "Action"]
  }
];
