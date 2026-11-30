export interface Movie {
  _id: string;
  title: string;
  year: number;
  genre: string;
  director: string;
  synopsis?: string;
}

export interface Review {
  _id: string;
  user: {
    _id: string;
    username: string;
  };
  movie: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface WatchlistItem {
  _id: string;
  movie: Movie;
  status: 'pending' | 'watched';
  updatedAt: string;
}

export interface UserSession {
  userId: string;
  username: string;
}