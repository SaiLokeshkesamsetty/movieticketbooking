import { Star, Clock, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Movie } from "@/data/movies";

interface MovieCardProps {
  movie: Movie;
  onBookTicket?: () => void;
}

const MovieCard = ({ movie, onBookTicket }: MovieCardProps) => {
  return (
    <Card className="group overflow-hidden hover:shadow-card transition-all duration-300 hover:scale-105 bg-card border-border">
      <div className="relative overflow-hidden">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-96 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4">
          <Badge className="bg-background/80 text-foreground backdrop-blur-sm">
            <Star className="h-3 w-3 mr-1 fill-primary text-primary" />
            {movie.rating}
          </Badge>
        </div>

        {/* Quick Actions */}
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button 
            onClick={onBookTicket}
            className="w-full bg-gradient-primary hover:opacity-90 text-primary-foreground font-semibold"
          >
            Book Tickets
          </Button>
        </div>
      </div>

      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-1">
          {movie.title}
        </h3>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {movie.genre.slice(0, 2).map((genre) => (
            <Badge key={genre} variant="secondary" className="text-xs">
              {genre}
            </Badge>
          ))}
        </div>

        <div className="space-y-2 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>{movie.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{new Date(movie.releaseDate).toLocaleDateString()}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {movie.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="text-sm">
            <span className="text-muted-foreground">From </span>
            <span className="text-lg font-bold text-primary">
              ₹{Math.min(...movie.showtimes.map(s => s.price))}
            </span>
          </div>
          
          <Button 
            variant="outline" 
            size="sm"
            onClick={onBookTicket}
            className="hover:bg-primary hover:text-primary-foreground"
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default MovieCard;