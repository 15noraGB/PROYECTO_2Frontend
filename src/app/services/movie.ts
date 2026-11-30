import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Movie, Review, WatchlistItem } from '../models/cinetrack.models';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api';

  getMovies(search?: string, genre?: string) {
    let params = new HttpParams();
    if (search) params = params.set('search', search);
    if (genre) params = params.set('genre', genre);
    return this.http.get<Movie[]>(`${this.apiUrl}/movies`, { params });
  }

  getMovieById(id: string) {
    return this.http.get<Movie>(`${this.apiUrl}/movies/${id}`);
  }

  createMovie(movie: Omit<Movie, '_id'>) {
    return this.http.post<Movie>(`${this.apiUrl}/movies`, movie);
  }

  updateMovie(id: string, data: Partial<Movie>) {
    return this.http.put<Movie>(`${this.apiUrl}/movies/${id}`, data);
  }

  deleteMovie(id: string) {
    return this.http.delete(`${this.apiUrl}/movies/${id}`);
  }

  getReviews(movieId: string) {
    return this.http.get<Review[]>(`${this.apiUrl}/movies/${movieId}/reviews`);
  }

  addReview(movieId: string, rating: number, comment: string) {
    return this.http.post<Review>(`${this.apiUrl}/movies/${movieId}/reviews`, { rating, comment });
  }

  deleteReview(reviewId: string) {
    return this.http.delete(`${this.apiUrl}/reviews/${reviewId}`);
  }

  getWatchlist() {
    return this.http.get<WatchlistItem[]>(`${this.apiUrl}/watchlist`);
  }

  saveToWatchlist(movieId: string, status: 'pending' | 'watched') {
    return this.http.post<WatchlistItem>(`${this.apiUrl}/watchlist`, { movieId, status });
  }

  removeFromWatchlist(movieId: string) {
    return this.http.delete(`${this.apiUrl}/watchlist/${movieId}`);
  }
}