export interface Genre {
  id: number;
  title: string;
}

export interface AudienceRating {
  id: number;
  title: string;
}

export interface Movie {
  id: number;
  title: string;
  synopsis: string;
  rating: string;
  runtime: number;
  imageUrl: string;
  relaseDate: string;
  genre: Genre;
  audienceRating: AudienceRating;
  reviews?: Review[] | null; // review can be omiited
}

export interface Review {
  id:number;
  movieId: number;
  description: string;
  rating: number;
  createdBy: string;
  createdDate: string;
  user?: ReviewUser | null;
}

export interface ReviewUser {
  name: string;
}