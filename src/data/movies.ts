import poster1 from "@/assets/movie-poster-1.jpg";
import poster2 from "@/assets/movie-poster-2.jpg";
import poster3 from "@/assets/movie-poster-3.jpg";

export interface Movie {
  id: string;
  title: string;
  genre: string[];
  rating: number;
  duration: string;
  releaseDate: string;
  poster: string;
  trailer: string;
  description: string;
  cast: string[];
  director: string;
  language: string;
  showtimes: Showtime[];
}

export interface Showtime {
  id: string;
  theater: string;
  address: string;
  times: string[];
  price: number;
}

export const movies: Movie[] = [
  {
    id: "1",
    title: "Midnight Chase",
    genre: ["Action", "Thriller"],
    rating: 8.4,
    duration: "2h 15m",
    releaseDate: "2024-01-15",
    poster: poster1,
    trailer: "https://example.com/trailer1",
    description: "A high-octane thriller following an undercover agent racing against time through the neon-lit streets of the city to prevent a catastrophic event.",
    cast: ["Ryan Stone", "Emma Clarke", "Marcus Webb"],
    director: "Sarah Johnson",
    language: "English",
    showtimes: [
      {
        id: "1-1",
        theater: "Cineplex Downtown",
        address: "123 Main St, Downtown",
        times: ["2:00 PM", "5:30 PM", "8:45 PM"],
        price: 12.99
      },
      {
        id: "1-2", 
        theater: "IMAX Theater Complex",
        address: "456 Mall Ave, Westside",
        times: ["1:15 PM", "4:30 PM", "7:45 PM", "10:30 PM"],
        price: 16.99
      }
    ]
  },
  {
    id: "2",
    title: "Dragon's Realm",
    genre: ["Fantasy", "Adventure"],
    rating: 9.1,
    duration: "2h 45m",
    releaseDate: "2024-02-22",
    poster: poster2,
    trailer: "https://example.com/trailer2",
    description: "An epic fantasy adventure where a young warrior must unite the ancient dragon clans to save the mystical realm from an ancient evil.",
    cast: ["Alex Morgan", "Luna Rodriguez", "Thor Bjornson"],
    director: "Michael Chen",
    language: "English",
    showtimes: [
      {
        id: "2-1",
        theater: "Grand Cinema Palace",
        address: "789 Royal Blvd, Uptown",
        times: ["12:30 PM", "4:15 PM", "8:00 PM"],
        price: 14.99
      },
      {
        id: "2-2",
        theater: "Cineplex Downtown", 
        address: "123 Main St, Downtown",
        times: ["1:45 PM", "6:15 PM", "9:30 PM"],
        price: 12.99
      }
    ]
  },
  {
    id: "3",
    title: "Coffee & Love",
    genre: ["Romance", "Comedy"],
    rating: 7.8,
    duration: "1h 52m",
    releaseDate: "2024-03-08",
    poster: poster3,
    trailer: "https://example.com/trailer3",
    description: "A heartwarming romantic comedy about two coffee shop owners who find love in the most unexpected way while competing for the same neighborhood.",
    cast: ["Sophie Blake", "Jamie Wilson", "Rose Chen"],
    director: "Emily Parker",
    language: "English",
    showtimes: [
      {
        id: "3-1",
        theater: "Cozy Screens",
        address: "321 Café Street, Artisan District",
        times: ["2:15 PM", "5:45 PM", "8:15 PM"],
        price: 11.99
      },
      {
        id: "3-2",
        theater: "IMAX Theater Complex",
        address: "456 Mall Ave, Westside", 
        times: ["3:00 PM", "6:30 PM", "9:15 PM"],
        price: 16.99
      }
    ]
  }
];

export const featuredMovie = movies[0];