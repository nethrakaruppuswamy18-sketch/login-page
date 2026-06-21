import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Film, 
  Search, 
  LogOut, 
  Plus, 
  Check, 
  Play, 
  Info, 
  ChevronRight, 
  Star, 
  X, 
  Tv, 
  Compass, 
  Heart,
  Grid
} from "lucide-react";
import { Movie, ActiveTab } from "../types";
import { MOVIES_DATABASE } from "../data/movies";

interface DashboardProps {
  userEmail: string;
  onLogout: () => void;
}

export default function Dashboard({ userEmail, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [myWatchlist, setMyWatchlist] = useState<string[]>([]);
  const [showNotification, setShowNotification] = useState(true);

  // Load custom watchlist persistence on mount
  useEffect(() => {
    const saved = localStorage.getItem(`watchlist_${userEmail}`);
    if (saved) {
      try {
        setMyWatchlist(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse watchlist state:", err);
      }
    }

    // Dismiss authorization alert message after 6 seconds
    const timer = setTimeout(() => {
      setShowNotification(false);
    }, 6000);
    return () => clearTimeout(timer);
  }, [userEmail]);

  const saveWatchlist = (updated: string[]) => {
    setMyWatchlist(updated);
    localStorage.setItem(`watchlist_${userEmail}`, JSON.stringify(updated));
  };

  const toggleWatchlist = (movieId: string) => {
    if (myWatchlist.includes(movieId)) {
      saveWatchlist(myWatchlist.filter((id) => id !== movieId));
    } else {
      saveWatchlist([...myWatchlist, movieId]);
    }
  };

  // Filter movies based on selected route and search term query
  const getFilteredMovies = (): Movie[] => {
    let list = MOVIES_DATABASE;

    // Filter by category or Watchlist tab
    if (activeTab === "movies") {
      // Show action-focused category rows or movies
      list = MOVIES_DATABASE.filter(m => m.genres.includes("Action") || m.genres.includes("Sci-Fi"));
    } else if (activeTab === "series") {
      list = MOVIES_DATABASE.filter(m => m.genres.includes("Thriller") || m.genres.includes("Mystery") || m.genres.includes("Drama"));
    } else if (activeTab === "my-list") {
      list = MOVIES_DATABASE.filter(m => myWatchlist.includes(m.id));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q) ||
          m.genres.some((g) => g.toLowerCase().includes(q))
      );
    }

    return list;
  };

  // Hero feature spotlight item selection
  const featuredHeroMovie = MOVIES_DATABASE[0]; // Apex Horizon

  const filteredMovies = getFilteredMovies();
  const categoriesList = ["Trending Now", "Popular on Stream", "Critically Acclaimed", "New Releases"] as const;

  return (
    <div className="bg-netflix-charcoal min-h-screen text-white font-sans relative select-none overflow-x-hidden" id="dashboard-root">
      
      {/* Dynamic Slide-down alert indicating login was successful */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -60 }}
            className="fixed top-20 right-4 md:right-10 z-50 bg-[#2e7d32] text-white px-5 py-3.5 rounded-lg shadow-2xl flex items-center gap-3 border border-green-500/30"
            id="success-login-toast"
          >
            <Check className="h-5 w-5 bg-white text-[#2e7d32] rounded-full p-0.5" />
            <div className="text-left">
              <p className="font-semibold text-sm">Welcome to Dashboard</p>
              <p className="text-xs text-white/90">Login Successful! Signed in as {userEmail}</p>
            </div>
            <button 
              onClick={() => setShowNotification(false)} 
              className="ml-3 text-white/80 hover:text-white cursor-pointer"
              id="close-toast-btn"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Styled Top-row Header Global Navigation */}
      <header className="sticky top-0 z-40 bg-netflix-charcoal/90 backdrop-blur-md border-b border-white/5 transition-colors duration-200" id="dash-header">
        <div className="max-w-[1400px] mx-auto px-4 md:px-10 h-16 md:h-20 flex items-center justify-between" id="header-container-ctr">
          
          {/* Logo & Category Navigation Area */}
          <div className="flex items-center gap-8 md:gap-12" id="header-left-pane">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab("home")} id="brand-logo-pane">
              <Film className="h-7 w-7 md:h-8 md:w-8 text-netflix-red" strokeWidth={2.5} />
              <span className="font-display font-bold text-xl md:text-2xl tracking-tighter text-netflix-red">
                CINEMA<span className="text-white">STREAM</span>
              </span>
            </div>

            {/* Nav tabs list */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium" id="desktop-routing-links">
              {(["home", "movies", "series", "my-list"] as ActiveTab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setSearchQuery("");
                  }}
                  className={`capitalize transition-colors duration-150 cursor-pointer ${
                    activeTab === tab
                      ? "text-white font-semibold border-b-2 border-netflix-red pb-1 -mb-1.5"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
                  id={`tab-btn-${tab}`}
                >
                  {tab === "my-list" ? "My Watchlist" : tab}
                </button>
              ))}
            </nav>
          </div>

          {/* Right Toolbar pane: Search, Profiles, Log out */}
          <div className="flex items-center gap-3 md:gap-6" id="header-right-pane">
            
            {/* Context Search filter block */}
            <div className="relative flex items-center" id="search-input-group">
              <Search className="absolute left-3 h-4 w-4 text-gray-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Titles, genres, terms..."
                className="bg-black/40 border border-white/10 hover:border-white/20 focus:border-netflix-red/60 focus:bg-black/70 text-white rounded-full py-1.5 pl-9 pr-4 text-xs md:text-sm w-44 md:w-64 focus:outline-none transition-all duration-300"
                id="search-input-field"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")} 
                  className="absolute right-3 text-gray-400 hover:text-white cursor-pointer"
                  id="search-clear-btn"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {/* Profile Avatar identifier with hover drop-down look */}
            <div className="hidden sm:flex items-center gap-2.5 bg-white/5 py-1 px-3 rounded-full border border-white/10" id="user-pill-info">
              <div className="bg-netflix-red text-white h-6 w-6 rounded-full text-xs font-bold font-sans flex items-center justify-center shadow-inner">
                {userEmail ? userEmail.substring(0, 1).toUpperCase() : "A"}
              </div>
              <span className="text-xs max-w-[110px] truncate text-gray-300 font-medium">{userEmail}</span>
            </div>

            {/* Redesigned Logout Button */}
            <button
              onClick={onLogout}
              className="bg-netflix-red/10 border border-netflix-red/35 hover:bg-netflix-red hover:text-white text-netflix-red px-3 md:px-4 py-1.5 md:py-2 rounded-md text-xs md:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 active:scale-95 cursor-pointer shadow-sm"
              title="Log Out"
              id="sign-out-dashboard-button"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Mobile secondary tab-bar (For high layout fidelity on devices) */}
        <div className="lg:hidden flex justify-around py-3 border-t border-white/5 bg-black/40 px-4" id="mobile-routing-bar">
          {(["home", "movies", "series", "my-list"] as ActiveTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setSearchQuery("");
              }}
              className={`text-xs capitalize transition-all px-2.5 py-1 rounded ${
                activeTab === tab
                  ? "bg-netflix-red text-white font-medium"
                  : "text-gray-400"
              }`}
              id={`tab-btn-mobile-${tab}`}
            >
              {tab === "my-list" ? "Watchlist" : tab}
            </button>
          ))}
        </div>
      </header>

      {/* Main Body content pane */}
      <main className="pb-24" id="main-content-flow">
        
        {/* Dynamic content title if filtering or querying */}
        {searchQuery && (
          <div className="max-w-[1400px] mx-auto px-4 md:px-10 py-6" id="search-title-ctr">
            <h2 className="text-lg md:text-xl text-gray-400">
              Showing search results corresponding to <span className="text-white font-semibold">"{searchQuery}"</span>
            </h2>
          </div>
        )}

        {/* Spotlight Showcase Hero Banner (Rendered only on Home tab when there is no query filters) */}
        {!searchQuery && activeTab === "home" && (
          <div className="relative w-full h-[380px] md:h-[600px] lg:h-[660px] bg-black" id="hero-spotlight-section">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-all duration-300 filter brightness-90 animate-fade-in"
              style={{
                backgroundImage: `linear-gradient(to top, #141414 0%, rgba(20,20,20,0.6) 40%, rgba(0,0,0,0.8) 100%), url(${featuredHeroMovie.thumbnail})`,
              }}
            />
            
            {/* Spotlight metadata overlays */}
            <div className="absolute inset-0 flex items-end" id="hero-overlay-contents">
              <div className="max-w-[1400px] mx-auto w-full px-4 md:px-10 pb-8 md:pb-16 text-left" id="hero-content-bounds">
                <motion.div 
                  initial={{ opacity: 0, y: 15 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ delay: 0.2 }}
                  className="space-y-3.5 max-w-[650px]"
                >
                  <div className="flex items-center gap-2.5 text-xs md:text-sm font-semibold text-netflix-red uppercase tracking-widest bg-netflix-red/10 border border-netflix-red/20 py-1 px-3 rounded-full w-fit">
                    <Tv className="h-3.5 w-3.5 animate-pulse" />
                    <span>Featured Spotlight Spot</span>
                  </div>

                  <h1 className="text-3xl md:text-5xl lg:text-6xl font-black font-display tracking-tight text-white leading-tight">
                    {featuredHeroMovie.title}
                  </h1>

                  {/* Rating, Match count stats */}
                  <div className="flex items-center gap-3.5 text-xs md:text-sm text-gray-200">
                    <span className="text-[#46d369] font-bold">{featuredHeroMovie.matchPercentage}% Match</span>
                    <span className="text-gray-400">{featuredHeroMovie.year}</span>
                    <span className="border border-white/40 px-1.5 py-0.5 rounded text-gray-300 text-[10px] md:text-xs">
                      {featuredHeroMovie.ratingCustom}
                    </span>
                    <span>{featuredHeroMovie.duration}</span>
                  </div>

                  <p className="text-gray-300 text-sm md:text-base leading-relaxed line-clamp-3 md:line-clamp-none font-sans">
                    {featuredHeroMovie.description}
                  </p>

                  {/* Interactive Dashboard Action panel */}
                  <div className="flex flex-wrap items-center gap-3 pt-3" id="hero-action-buttons">
                    <button 
                      onClick={() => setSelectedMovie(featuredHeroMovie)}
                      className="bg-white text-black hover:bg-neutral-200 px-6 py-2.5 md:px-8 md:py-3 rounded font-bold text-sm md:text-base transition-all flex items-center gap-2 cursor-pointer shadow-lg active:scale-95"
                      id="hero-play-button"
                    >
                      <Play className="h-5 w-5 fill-black" />
                      <span>Play Now</span>
                    </button>

                    <button 
                      onClick={() => toggleWatchlist(featuredHeroMovie.id)}
                      className="bg-white/15 hover:bg-white/25 border border-white/20 px-4 py-2.5 md:px-6 md:py-3 rounded font-semibold text-xs md:text-sm transition-all flex items-center gap-1.5 cursor-pointer text-white active:scale-95"
                      id="hero-save-button"
                    >
                      {myWatchlist.includes(featuredHeroMovie.id) ? (
                        <>
                          <Check className="h-4 w-4 text-[#46d369]" />
                          <span>Added to Watchlist</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          <span>My Watchlist</span>
                        </>
                      )}
                    </button>

                    <button 
                      onClick={() => setSelectedMovie(featuredHeroMovie)}
                      className="bg-[#2a2a2a]/95 hover:bg-[#333333] border border-white/5 p-2.5 md:p-3 rounded text-white transition-all cursor-pointer"
                      title="More details"
                      id="hero-info-button"
                    >
                      <Info className="h-5 w-5" />
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Row Containers */}
        <div className={`max-w-[1400px] mx-auto px-4 md:px-10 mt-6 space-y-8 ${(!searchQuery && activeTab === "home") ? "md:-mt-14 relative z-20" : ""}`} id="rows-outer-layout">
          
          {searchQuery || activeTab !== "home" ? (
            // Grid representation for list view queries or tabs
            <div className="space-y-6" id="grid-tab-display">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <h2 className="text-xl md:text-3xl font-bold font-sans tracking-tight capitalize flex items-center gap-2.5">
                  <Grid className="h-6 w-6 text-netflix-red" />
                  <span>
                    {activeTab === "my-list" ? "My Watchlist Collection" : `${activeTab} catalog`}
                  </span>
                </h2>
                <span className="text-xs text-gray-400 font-medium">
                  {filteredMovies.length} items found
                </span>
              </div>

              {filteredMovies.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-5" id="filtered-layout-grid">
                  {filteredMovies.map((movie) => (
                    <MovieCard 
                      key={movie.id} 
                      movie={movie} 
                      onSelect={() => setSelectedMovie(movie)} 
                      onToggleWatchlist={toggleWatchlist}
                      isInWatchlist={myWatchlist.includes(movie.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-24 text-center space-y-3 bg-white/5 border border-white/5 rounded-xl px-4" id="empty-state-card">
                  <Compass className="h-10 w-10 text-gray-500 mx-auto" />
                  <p className="text-gray-300 font-medium text-lg">No content matches found</p>
                  <p className="text-xs text-gray-500 max-w-[320px] mx-auto">
                    Try searching for titles like "Apex", "Neon", or "Codebreakers" to view details.
                  </p>
                </div>
              )}
            </div>
          ) : (
            // Standard curated row layout for standard landing Tab Dashboard
            categoriesList.map((category) => {
              const categoryMovies = MOVIES_DATABASE.filter(m => m.category === category);
              if (categoryMovies.length === 0) return null;

              return (
                <section key={category} className="space-y-3" id={`section-category-${category.replace(/\s+/g, '-').toLowerCase()}`}>
                  <div className="flex items-center justify-between" id={`header-${category.replace(/\s+/g, '-').toLowerCase()}`}>
                    <h3 className="text-lg md:text-2xl font-bold tracking-tight hover:text-netflix-red transition-colors duration-150 flex items-center gap-2 cursor-pointer">
                      <span>{category}</span>
                      <ChevronRight className="h-4 w-4 md:h-5 md:w-5 text-gray-400" />
                    </h3>
                  </div>

                  {/* Curated scroll cards row */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-5" id={`grid-row-${category.replace(/\s+/g, '-').toLowerCase()}`}>
                    {categoryMovies.map((movie) => (
                      <MovieCard 
                        key={movie.id} 
                        movie={movie} 
                        onSelect={() => setSelectedMovie(movie)} 
                        onToggleWatchlist={toggleWatchlist}
                        isInWatchlist={myWatchlist.includes(movie.id)}
                      />
                    ))}
                  </div>
                </section>
              );
            })
          )}
        </div>
      </main>

      {/* Popover Backdrop detail Modal Overlay */}
      <AnimatePresence>
        {selectedMovie && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto"
            onClick={() => setSelectedMovie(null)}
            id="backdrop-overlay-component"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-netflix-gray w-full max-w-[700px] rounded-lg overflow-hidden border border-white/10 text-left shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
              id="details-modal"
            >
              {/* Image banner inside details modal */}
              <div className="relative h-[230px] md:h-[350px] bg-black" id="modal-banner-image">
                <img 
                  src={selectedMovie.thumbnail} 
                  alt={selectedMovie.title} 
                  className="w-full h-full object-cover brightness-95"
                />
                
                {/* Horizontal bottom linear shadow */}
                <div className="absolute inset-0 bg-gradient-to-t from-netflix-gray via-transparent to-black/70" />

                {/* Close banner modal element */}
                <button
                  onClick={() => setSelectedMovie(null)}
                  className="absolute top-4 right-4 bg-black/60 hover:bg-black text-white p-2 rounded-full cursor-pointer transition-colors"
                  id="close-modal-button"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Sub-banner Title text */}
                <div className="absolute bottom-6 left-6 md:left-10" id="title-in-banner-place">
                  <h2 className="text-2xl md:text-4xl font-black font-display tracking-tight text-white mb-2 shadow-sm">
                    {selectedMovie.title}
                  </h2>
                  <div className="flex items-center gap-3 text-xs md:text-sm text-gray-200">
                    <span className="text-[#46d369] font-semibold">{selectedMovie.matchPercentage}% Match</span>
                    <span>{selectedMovie.year}</span>
                    <span>{selectedMovie.duration}</span>
                  </div>
                </div>
              </div>

              {/* Informative text segments */}
              <div className="p-6 md:p-10 space-y-6" id="modal-descriptive-body">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="modal-split-grid">
                  
                  {/* Summary & interactive button row elements */}
                  <div className="md:col-span-2 space-y-4 text-left" id="modal-body-left">
                    <div className="flex gap-2">
                      <span className="border border-white/30 px-2 py-0.5 rounded text-gray-300 text-xs uppercase font-medium">
                        {selectedMovie.ratingCustom}
                      </span>
                      <span className="bg-white/10 px-2 py-0.5 rounded text-white text-xs font-semibold">
                        HD
                      </span>
                      <span className="bg-netflix-red text-white px-2 py-0.5 rounded text-xs font-semibold">
                        4K ULTRA
                      </span>
                    </div>

                    <p className="text-gray-300 text-sm md:text-base leading-relaxed" id="modal-descriptive-paragraph">
                      {selectedMovie.description}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-3" id="modal-action-row">
                      <button 
                        onClick={() => {
                          alert(`Streaming simulation started for "${selectedMovie.title}". Enjoy your viewing!`);
                          setSelectedMovie(null);
                        }}
                        className="bg-white text-black hover:bg-neutral-200 px-6 py-2.5 rounded font-bold text-sm transition-all flex items-center gap-2 cursor-pointer shadow-md active:scale-95"
                        id="modal-play-now"
                      >
                        <Play className="h-4.5 w-4.5 fill-black" />
                        <span>Watch Now</span>
                      </button>

                      <button 
                        onClick={() => toggleWatchlist(selectedMovie.id)}
                        className="bg-white/10 hover:bg-white/15 border border-white/10 p-2.5 rounded text-white font-medium cursor-pointer transition-colors active:scale-95 flex items-center gap-1.5 text-xs"
                        id="modal-watchlist-toggle"
                      >
                        {myWatchlist.includes(selectedMovie.id) ? (
                          <>
                            <Check className="h-4 w-4 text-[#46d369]" />
                            <span>In Watchlist</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-4 w-4" />
                            <span>Add to Watchlist</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Genres, categories descriptors */}
                  <div className="text-xs md:text-sm text-gray-400 space-y-3.5 text-left" id="modal-body-right">
                    <div>
                      <span className="text-gray-500 block text-[11px] uppercase tracking-normal">Direct Genres</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {selectedMovie.genres.map((g) => (
                          <span key={g} className="bg-white/5 border border-white/5 px-2 py-0.5 rounded text-gray-300">
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-gray-500 block text-[11px] uppercase tracking-normal text-left">Category Row</span>
                      <span className="text-white mt-1 block">{selectedMovie.category}</span>
                    </div>

                    <div>
                      <span className="text-gray-500 block text-[11px] uppercase tracking-normal">Technical Info</span>
                      <span className="text-gray-300 mt-1 block">Surround Audio 5.1 / Atmos Enabled</span>
                    </div>
                  </div>
                </div>

                {/* Legal compliance disclosure */}
                <div className="border-t border-white/10 pt-5 text-[11px] text-gray-500 leading-normal text-left" id="modal-copyright-text">
                  Licensed with fair-use original credits. High quality visual assets powered by Unsplash. Digital streaming rights mock restricted to active educational session preview.
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Styled Footer for the dashboard */}
      <footer className="bg-black/90 py-12 px-6 md:px-16 border-t border-white/5 text-gray-500 text-sm" id="dashboard-footer">
        <div className="max-w-[1000px] mx-auto space-y-6 text-left" id="dashboard-footer-bounds">
          <div className="flex items-center gap-6 text-[#737373]" id="socials-mock">
            <Film className="h-5 w-5 hover:text-white cursor-pointer transition-colors" />
            <span className="text-xs hover:underline cursor-pointer">Interactive Experience Portal</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs" id="footer-grid-links-dash">
            <a href="#" className="hover:underline">Audio Description</a>
            <a href="#" className="hover:underline">Help Center</a>
            <a href="#" className="hover:underline">Gift Cards</a>
            <a href="#" className="hover:underline">Media Center</a>
            <a href="#" className="hover:underline">Investor Relations</a>
            <a href="#" className="hover:underline">Jobs</a>
            <a href="#" className="hover:underline">Terms of Use</a>
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Legal Notices</a>
            <a href="#" className="hover:underline">Cookie Preferences</a>
            <a href="#" className="hover:underline">Corporate Information</a>
            <a href="#" className="hover:underline">Contact Us</a>
          </div>

          <p className="text-[11px] text-gray-600 pt-3" id="legal-underprint">
            © 2026 CinemaStream. Engineered for premium digital UI exploration. All titles, mock-up logs and creative materials are original mock assets.
          </p>
        </div>
      </footer>
    </div>
  );
}

// Internal reusable card components
interface MovieCardProps {
  key?: string;
  movie: Movie;
  onSelect: () => void;
  onToggleWatchlist: (id: string) => void;
  isInWatchlist: boolean;
}

function MovieCard({ movie, onSelect, onToggleWatchlist, isInWatchlist }: MovieCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.04, y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="bg-netflix-gray border border-white/5 rounded-md overflow-hidden group cursor-pointer shadow-lg relative h-[250px] sm:h-[280px] flex flex-col justify-between"
      onClick={onSelect}
      id={`movie-card-${movie.id}`}
    >
      
      {/* Thumbnail backdrop image with fade entry */}
      <div className="relative w-full h-[62%] bg-black overflow-hidden" id={`movie-thumb-ctr-${movie.id}`}>
        <img 
          src={movie.thumbnail} 
          alt={movie.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Rating pill overlay */}
        <span 
          className="absolute top-2.5 left-2.5 bg-black/70 border border-white/10 text-white text-[10px] px-1.5 py-0.5 rounded font-semibold"
          id={`rating-pill-${movie.id}`}
        >
          {movie.ratingCustom}
        </span>

        {/* Floating Quick Action Overlays visible on hover state */}
        <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2" id={`over-hover-utils-${movie.id}`}>
          <div className="bg-white/90 text-black p-2 rounded-full shadow-md" title="Play">
            <Play className="h-4 w-4 fill-black" />
          </div>
        </div>
      </div>

      {/* Narrative container */}
      <div className="p-3.5 flex-1 flex flex-col justify-between" id={`narrative-${movie.id}`}>
        <div className="text-left">
          <h4 className="font-bold text-sm md:text-base text-white line-clamp-1 group-hover:text-netflix-red transition-colors duration-150">
            {movie.title}
          </h4>
          
          <div className="flex items-center gap-2 text-[11px] text-gray-400 mt-1">
            <span className="text-[#46d369] font-medium">{movie.matchPercentage}% Match</span>
            <span>{movie.year}</span>
          </div>
        </div>

        {/* Watchlist toggle element and tags */}
        <div className="flex items-center justify-between text-[11px] text-gray-500 border-t border-white/5 pt-2 mt-1.5" id={`card-utils-row-${movie.id}`}>
          <span className="truncate max-w-[70px] font-sans text-gray-400">
            {movie.genres[0]}
          </span>
          
          {/* Action icon */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWatchlist(movie.id);
            }}
            className="p-1 rounded-full text-gray-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
            title={isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
            id={`toggle-watch-card-${movie.id}`}
          >
            {isInWatchlist ? (
              <Check className="h-3.5 w-3.5 text-[#46d369]" />
            ) : (
              <Plus className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
