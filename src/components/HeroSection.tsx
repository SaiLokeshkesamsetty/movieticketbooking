import { Play, Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Movie } from "@/data/movies";

interface HeroSectionProps {
  movie: Movie;
  onBookTicket?: () => void;
  onWatchTrailer?: () => void;
}

const HeroSection = ({ movie, onBookTicket, onWatchTrailer }: HeroSectionProps) => {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl space-y-6">
          {/* Movie Title */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
            {movie.title}
          </h1>

          {/* Movie Meta */}
          <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-primary text-primary" />
              <span className="text-lg font-semibold text-foreground">{movie.rating}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span>{movie.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>{new Date(movie.releaseDate).getFullYear()}</span>
            </div>
          </div>

          {/* Genres */}
          <div className="flex flex-wrap gap-2">
            {movie.genre.map((genre) => (
              <Badge key={genre} variant="secondary" className="px-3 py-1">
                {genre}
              </Badge>
            ))}
          </div>

          {/* Description */}
          <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
            {movie.description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              onClick={onBookTicket}
              className="bg-gradient-primary hover:opacity-90 text-primary-foreground font-semibold px-8 py-3 text-lg shadow-glow"
            >
              Book Tickets Now
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              onClick={onWatchTrailer}
              className="border-2 hover:bg-foreground hover:text-background px-8 py-3 text-lg"
            >
              <Play className="h-5 w-5 mr-2" />
              Watch Trailer
            </Button>
          </div>

          {/* Pricing Info */}
          <div className="pt-4">
            <p className="text-sm text-muted-foreground">
              Tickets from{" "}
              <span className="text-2xl font-bold text-primary">
                ₹{Math.min(...movie.showtimes.map(s => s.price))}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;