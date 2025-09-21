import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import MovieCard from "@/components/MovieCard";
import { movies, featuredMovie } from "@/data/movies";

const Index = () => {
  const { toast } = useToast();
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  const handleBookTicket = (movieTitle?: string) => {
    toast({
      title: "Coming Soon!",
      description: movieTitle 
        ? `Booking for "${movieTitle}" will be available once you connect Supabase for backend functionality.`
        : "Ticket booking will be available once you connect Supabase for backend functionality.",
    });
  };

  const handleWatchTrailer = () => {
    toast({
      title: "Trailer",
      description: "Trailer functionality coming soon!",
    });
  };

  const allGenres = Array.from(new Set(movies.flatMap(movie => movie.genre)));
  const filteredMovies = selectedGenre 
    ? movies.filter(movie => movie.genre.includes(selectedGenre))
    : movies;

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      
      {/* Hero Section */}
      <HeroSection 
        movie={featuredMovie}
        onBookTicket={() => handleBookTicket(featuredMovie.title)}
        onWatchTrailer={handleWatchTrailer}
      />

      {/* Movies Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Now Showing</h2>
            <p className="text-xl text-muted-foreground">Book your tickets for the latest movies</p>
          </div>

          {/* Genre Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <button
              onClick={() => setSelectedGenre(null)}
              className={`px-4 py-2 rounded-full transition-colors ${
                selectedGenre === null
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-primary/20'
              }`}
            >
              All Movies
            </button>
            {allGenres.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-2 rounded-full transition-colors ${
                  selectedGenre === genre
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-primary/20'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>

          {/* Movies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onBookTicket={() => handleBookTicket(movie.title)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold">C</span>
            </div>
            <h3 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              CinemaBook
            </h3>
          </div>
          <p className="text-muted-foreground mb-4">
            Your premier destination for movie ticket booking
          </p>
          <p className="text-sm text-muted-foreground">
            © 2024 CinemaBook. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
