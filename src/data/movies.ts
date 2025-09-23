import rrrPoster from "@/assets/rrr-poster.jpg";
import pushpaPoster from "@/assets/pushpa-poster.jpg";
import baahubali2Poster from "@/assets/baahubali2-poster.jpg";
import arjunReddyPoster from "@/assets/arjun-reddy-poster.jpg";
import alaVaikunthapurramuloooPoster from "@/assets/ala-vaikunthapurramuloo-poster.jpg";
import magadheeraPoster from "@/assets/magadheera-poster.jpg";
import pokiriPoster from "@/assets/pokiri-poster.jpg";
import eegaPoster from "@/assets/eega-poster.jpg";
import fidaaPoster from "@/assets/fidaa-poster.jpg";
import geethaGovindamPoster from "@/assets/geetha-govindam-poster.jpg";
import rangasthalamPoster from "@/assets/rangasthalam-poster.jpg";
import jerseyPoster from "@/assets/jersey-poster.jpg";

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
    title: "RRR",
    genre: ["Action", "Drama", "Period"],
    rating: 9.2,
    duration: "3h 7m",
    releaseDate: "2022-03-25",
    poster: rrrPoster,
    trailer: "https://example.com/trailer1",
    description: "A fictional story of two legendary revolutionaries and their journey away from home before they started fighting for their country in 1920s.",
    cast: ["Ram Charan", "Jr NTR", "Alia Bhatt", "Ajay Devgn"],
    director: "S.S. Rajamouli",
    language: "Telugu",
    showtimes: [
      {
        id: "1-1",
        theater: "PVR Cinemas",
        address: "Forum Mall, Kukatpally",
        times: ["10:00 AM", "2:00 PM", "6:00 PM", "9:30 PM"],
        price: 250
      },
      {
        id: "1-2", 
        theater: "INOX Multiplex",
        address: "City Center Mall, Banjara Hills",
        times: ["11:30 AM", "3:30 PM", "7:30 PM"],
        price: 300
      }
    ]
  },
  {
    id: "2",
    title: "Pushpa: The Rise",
    genre: ["Action", "Crime", "Drama"],
    rating: 8.9,
    duration: "2h 59m",
    releaseDate: "2021-12-17",
    poster: pushpaPoster,
    trailer: "https://example.com/trailer2",
    description: "Violence erupts between red sandalwood smugglers and the police charged with bringing down their organization.",
    cast: ["Allu Arjun", "Rashmika Mandanna", "Fahadh Faasil"],
    director: "Sukumar",
    language: "Telugu",
    showtimes: [
      {
        id: "2-1",
        theater: "AMB Cinemas",
        address: "Gachibowli, Hyderabad",
        times: ["1:00 PM", "4:30 PM", "8:00 PM"],
        price: 200
      },
      {
        id: "2-2",
        theater: "Prasads IMAX", 
        address: "Necklace Road, Hyderabad",
        times: ["12:00 PM", "3:45 PM", "7:15 PM", "10:45 PM"],
        price: 350
      }
    ]
  },
  {
    id: "3",
    title: "Baahubali 2",
    genre: ["Action", "Drama", "Fantasy"],
    rating: 9.0,
    duration: "2h 47m",
    releaseDate: "2017-04-28",
    poster: baahubali2Poster,
    trailer: "https://example.com/trailer3",
    description: "When Shiva, the son of Bahubali, learns about his heritage, he begins to look for answers. His story is juxtaposed with past events that unfolded in the Mahishmati Kingdom.",
    cast: ["Prabhas", "Rana Daggubati", "Anushka Shetty", "Tamannaah"],
    director: "S.S. Rajamouli",
    language: "Telugu",
    showtimes: [
      {
        id: "3-1",
        theater: "Sangam Cinemas",
        address: "RTC X Roads, Hyderabad",
        times: ["2:30 PM", "6:15 PM", "9:45 PM"],
        price: 180
      },
      {
        id: "3-2",
        theater: "PVR Forum Mall",
        address: "Kukatpally, Hyderabad", 
        times: ["1:15 PM", "5:00 PM", "8:30 PM"],
        price: 250
      }
    ]
  },
  {
    id: "4",
    title: "Arjun Reddy",
    genre: ["Romance", "Drama"],
    rating: 8.1,
    duration: "3h 2m",
    releaseDate: "2017-08-25",
    poster: arjunReddyPoster,
    trailer: "https://example.com/trailer4",
    description: "A short-tempered house surgeon gets used to drugs and drinks when his girlfriend is forced to marry another person.",
    cast: ["Vijay Deverakonda", "Shalini Pandey", "Jia Sharma"],
    director: "Sandeep Reddy Vanga",
    language: "Telugu",
    showtimes: [
      {
        id: "4-1",
        theater: "Cinemax",
        address: "City Center Mall, Hyderabad",
        times: ["3:00 PM", "6:30 PM", "10:00 PM"],
        price: 220
      }
    ]
  },
  {
    id: "5",
    title: "Ala Vaikunthapurramuloo",
    genre: ["Action", "Comedy", "Drama"],
    rating: 8.3,
    duration: "2h 45m",
    releaseDate: "2020-01-12",
    poster: alaVaikunthapurramuloooPoster,
    trailer: "https://example.com/trailer5",
    description: "After growing up enduring criticism from his father, a young man finds his world shaken upon learning he was switched at birth with a millionaire's son.",
    cast: ["Allu Arjun", "Pooja Hegde", "Tabu", "Jayaram"],
    director: "Trivikram Srinivas",
    language: "Telugu",
    showtimes: [
      {
        id: "5-1",
        theater: "Asian Cinemas",
        address: "Uppal, Hyderabad",
        times: ["2:00 PM", "5:30 PM", "9:00 PM"],
        price: 170
      }
    ]
  },
  {
    id: "6",
    title: "Magadheera",
    genre: ["Action", "Fantasy", "Romance"],
    rating: 8.7,
    duration: "2h 39m",
    releaseDate: "2009-07-31",
    poster: magadheeraPoster,
    trailer: "https://example.com/trailer6",
    description: "A warrior gets reincarnated 400 years later, after trying to save the princess and the kingdom, who also dies along with him. He then sets back again to fight against all odds and win his love back.",
    cast: ["Ram Charan", "Kajal Aggarwal", "Dev Gill"],
    director: "S.S. Rajamouli",
    language: "Telugu",
    showtimes: [
      {
        id: "6-1",
        theater: "Sudarshan Theatre",
        address: "RTC X Roads, Hyderabad",
        times: ["1:30 PM", "5:00 PM", "8:30 PM"],
        price: 150
      }
    ]
  },
  {
    id: "7",
    title: "Pokiri",
    genre: ["Action", "Crime", "Thriller"],
    rating: 8.5,
    duration: "2h 44m",
    releaseDate: "2006-04-28",
    poster: pokiriPoster,
    trailer: "https://example.com/trailer7",
    description: "Pandu is a killer for hire, and will accept any contract provided the amount is right. The police want him for questioning, while the underworld needs him to silence their opponents.",
    cast: ["Mahesh Babu", "Ileana D'Cruz", "Prakash Raj"],
    director: "Puri Jagannadh",
    language: "Telugu",
    showtimes: [
      {
        id: "7-1",
        theater: "Devi Theatre",
        address: "RTC X Roads, Hyderabad",
        times: ["3:15 PM", "6:45 PM", "9:45 PM"],
        price: 140
      }
    ]
  },
  {
    id: "8",
    title: "Eega",
    genre: ["Fantasy", "Romance", "Thriller"],
    rating: 8.4,
    duration: "2h 14m",
    releaseDate: "2012-07-06",
    poster: eegaPoster,
    trailer: "https://example.com/trailer8",
    description: "Nani loves Bindu but is killed by a jealous Sudeep, who lusts after Bindu. Nani is reborn as a fly and tries to protect Bindu and take revenge on Sudeep.",
    cast: ["Nani", "Samantha Ruth Prabhu", "Sudeep"],
    director: "S.S. Rajamouli",
    language: "Telugu",
    showtimes: [
      {
        id: "8-1",
        theater: "Bramaramba Theatre",
        address: "Kukatpally, Hyderabad",
        times: ["2:45 PM", "6:00 PM", "9:15 PM"],
        price: 130
      }
    ]
  },
  {
    id: "9",
    title: "Fidaa",
    genre: ["Romance", "Drama"],
    rating: 8.0,
    duration: "2h 28m",
    releaseDate: "2017-07-21",
    poster: fidaaPoster,
    trailer: "https://example.com/trailer9",
    description: "Varun falls in love with Bhanu when he helps her and her grandmother. However, he keeps his love a secret when he learns that she is already engaged to someone else.",
    cast: ["Varun Tej", "Sai Pallavi", "Raja Chembolu"],
    director: "Sekhar Kammula",
    language: "Telugu",
    showtimes: [
      {
        id: "9-1",
        theater: "Mallikarjuna Theatre",
        address: "Kukatpally, Hyderabad",
        times: ["1:00 PM", "4:15 PM", "7:30 PM"],
        price: 120
      }
    ]
  },
  {
    id: "10",
    title: "Geetha Govindam",
    genre: ["Romance", "Comedy"],
    rating: 7.9,
    duration: "2h 22m",
    releaseDate: "2018-08-15",
    poster: geethaGovindamPoster,
    trailer: "https://example.com/trailer10",
    description: "An innocent young lecturer is misunderstood as a pervert and despised by a woman who co-incidentally turns out to be the younger sister of his brother-in-law.",
    cast: ["Vijay Deverakonda", "Rashmika Mandanna", "Subbaraju"],
    director: "Parasuram",
    language: "Telugu",
    showtimes: [
      {
        id: "10-1",
        theater: "Shanti Theatre",
        address: "RTC X Roads, Hyderabad",
        times: ["2:30 PM", "5:45 PM", "9:00 PM"],
        price: 110
      }
    ]
  },
  {
    id: "11",
    title: "Rangasthalam",
    genre: ["Action", "Drama"],
    rating: 8.8,
    duration: "2h 59m",
    releaseDate: "2018-03-30",
    poster: rangasthalamPoster,
    trailer: "https://example.com/trailer11",
    description: "The fear of his elder brother's death starts to haunt an innocent, hearing impaired guy after they both join forces to overthrow the unlawful 30 year long regime of their village's president.",
    cast: ["Ram Charan", "Samantha Ruth Prabhu", "Aadhi Pinisetty"],
    director: "Sukumar",
    language: "Telugu",
    showtimes: [
      {
        id: "11-1",
        theater: "Venkatramana Theatre",
        address: "Secunderabad",
        times: ["1:45 PM", "5:15 PM", "8:45 PM"],
        price: 160
      }
    ]
  },
  {
    id: "12",
    title: "Jersey",
    genre: ["Drama", "Sport"],
    rating: 8.6,
    duration: "2h 37m",
    releaseDate: "2019-04-19",
    poster: jerseyPoster,
    trailer: "https://example.com/trailer12",
    description: "A failed cricketer decides to revive his cricketing career in his late 30s despite everyone being skeptical of his ability to do so.",
    cast: ["Nani", "Shraddha Srinath", "Harish Kalyan"],
    director: "Gowtam Tinnanuri",
    language: "Telugu",
    showtimes: [
      {
        id: "12-1",
        theater: "Satyam Theatre",
        address: "Ameerpet, Hyderabad",
        times: ["3:30 PM", "7:00 PM", "10:15 PM"],
        price: 190
      }
    ]
  }
];

export const featuredMovie = movies[0];