import { useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, MapPin, Clock, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { movies } from "@/data/movies";
import { useAuth } from "@/contexts/AuthContext";

const SeatSelection = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const showtimeId = searchParams.get("showtime");
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const movie = movies.find(m => m.id === movieId);
  const showtime = movie?.showtimes.find(s => s.id === showtimeId);

  if (!movie || !showtime) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Movie not found</h2>
          <Button onClick={() => navigate("/")} variant="outline">
            Go Back Home
          </Button>
        </div>
      </div>
    );
  }

  // Generate seat layout (10 rows, 12 seats per row)
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const seatsPerRow = 12;
  
  // Some seats are occupied (for demo)
  const occupiedSeats = ['A5', 'A6', 'B3', 'C7', 'C8', 'D1', 'F5', 'F6', 'F7'];

  const toggleSeat = (seatId: string) => {
    if (occupiedSeats.includes(seatId)) return;
    
    setSelectedSeats(prev => 
      prev.includes(seatId) 
        ? prev.filter(id => id !== seatId)
        : [...prev, seatId]
    );
  };

  const getSeatStatus = (seatId: string) => {
    if (occupiedSeats.includes(seatId)) return 'occupied';
    if (selectedSeats.includes(seatId)) return 'selected';
    return 'available';
  };

  const getSeatClass = (status: string) => {
    switch (status) {
      case 'occupied':
        return 'bg-destructive cursor-not-allowed opacity-60';
      case 'selected':
        return 'bg-primary text-primary-foreground cursor-pointer';
      case 'available':
        return 'bg-muted hover:bg-primary/20 cursor-pointer';
      default:
        return 'bg-muted cursor-pointer';
    }
  };

  const totalPrice = selectedSeats.length * showtime.price;

  const handleBooking = () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (selectedSeats.length === 0) {
      toast({
        title: "No seats selected",
        description: "Please select at least one seat to continue.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Booking Confirmed!",
      description: `Successfully booked ${selectedSeats.length} seats for ${movie.title}`,
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => navigate("/")} size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{movie.title}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {showtime.theater}
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                Today
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seat Map */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Select Your Seats</CardTitle>
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-muted rounded"></div>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-primary rounded"></div>
                    <span>Selected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-destructive rounded opacity-60"></div>
                    <span>Occupied</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Screen */}
                <div className="text-center mb-8">
                  <div className="w-full h-2 bg-gradient-to-r from-primary/20 via-primary to-primary/20 rounded-full mb-2"></div>
                  <p className="text-sm text-muted-foreground">SCREEN</p>
                </div>

                {/* Seats */}
                <div className="space-y-2">
                  {rows.map((row) => (
                    <div key={row} className="flex items-center justify-center gap-2">
                      <div className="w-6 text-sm font-medium text-muted-foreground">{row}</div>
                      <div className="flex gap-1">
                        {Array.from({ length: seatsPerRow }, (_, index) => {
                          const seatNumber = index + 1;
                          const seatId = `${row}${seatNumber}`;
                          const status = getSeatStatus(seatId);
                          
                          return (
                            <button
                              key={seatId}
                              onClick={() => toggleSeat(seatId)}
                              className={`w-8 h-8 rounded text-xs font-medium transition-colors ${getSeatClass(status)}`}
                              disabled={status === 'occupied'}
                            >
                              {seatNumber}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h3 className="font-semibold">{movie.title}</h3>
                  <div className="flex flex-wrap gap-1">
                    {movie.genre.map((g) => (
                      <Badge key={g} variant="secondary">{g}</Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Theater:</span>
                    <span>{showtime.theater}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span>Today</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time:</span>
                    <span>{showtime.times[0]}</span>
                  </div>
                </div>

                {selectedSeats.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Selected Seats:</span>
                      <span>{selectedSeats.join(', ')}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tickets:</span>
                      <span>{selectedSeats.length} × ${showtime.price}</span>
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between font-semibold">
                        <span>Total:</span>
                        <span>${totalPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Button 
              onClick={handleBooking}
              className="w-full bg-gradient-primary hover:opacity-90"
              disabled={selectedSeats.length === 0}
            >
              {user ? `Book ${selectedSeats.length} Tickets` : 'Sign In to Book'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;