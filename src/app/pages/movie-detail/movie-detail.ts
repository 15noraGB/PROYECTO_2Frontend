import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MovieService } from '../../services/movie';
import { AuthService } from '../../services/auth';
import { Movie, Review } from '../../models/cinetrack.models';

@Component({
  selector: 'app-movie-detail',
  imports: [FormsModule, RouterLink],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css'
})
export class MovieDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private movieService = inject(MovieService);
  auth = inject(AuthService);

  movie = signal<Movie | null>(null);
  reviews = signal<Review[]>([]);
  loading = signal(true);

  // Estado de Watchlist para esta película
  watchlistStatus = signal<'pending' | 'watched' | null>(null);
  watchlistMsg = signal('');

  // Formulario de nueva reseña
  rating = 5;
  comment = '';
  reviewError = signal('');

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadMovieData(id);
    }
  }

  loadMovieData(id: string) {
    this.loading.set(true);
    this.movieService.getMovieById(id).subscribe({
      next: (movieData) => {
        this.movie.set(movieData);
        this.loading.set(false);
        this.loadReviews(id);
        if (this.auth.currentUser()) {
          this.checkWatchlistStatus(id);
        }
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  loadReviews(movieId: string) {
    this.movieService.getReviews(movieId).subscribe({
      next: (data) => this.reviews.set(data)
    });
  }

  checkWatchlistStatus(movieId: string) {
    this.movieService.getWatchlist().subscribe({
      next: (items) => {
        const found = items.find((item) => item.movie._id === movieId);
        this.watchlistStatus.set(found ? found.status : null);
      }
    });
  }

  updateWatchlist(status: 'pending' | 'watched') {
    const m = this.movie();
    if (!m) return;

    this.movieService.saveToWatchlist(m._id, status).subscribe({
      next: () => {
        this.watchlistStatus.set(status);
        this.watchlistMsg.set(
          status === 'watched' ? 'Marcada como vista ✅' : 'Guardada en pendientes 📌'
        );
        setTimeout(() => this.watchlistMsg.set(''), 3000);
      }
    });
  }

  submitReview() {
    const m = this.movie();
    if (!m) return;

    this.reviewError.set('');
    this.movieService.addReview(m._id, this.rating, this.comment).subscribe({
      next: () => {
        this.comment = '';
        this.rating = 5;
        this.loadReviews(m._id);
      },
      error: (err) => {
        this.reviewError.set(err.error?.error || 'Error al publicar la reseña');
      }
    });
  }

  deleteReview(reviewId: string) {
    const m = this.movie();
    if (!m) return;

    this.movieService.deleteReview(reviewId).subscribe({
      next: () => this.loadReviews(m._id)
    });
  }

  deleteMovie() {
    const m = this.movie();
    if (!m || !confirm(`¿Seguro que quieres eliminar "${m.title}" del catálogo?`)) return;

    this.movieService.deleteMovie(m._id).subscribe({
      next: () => this.router.navigate(['/'])
    });
  }
}