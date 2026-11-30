import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie';
import { AuthService } from '../../services/auth';
import { WatchlistItem } from '../../models/cinetrack.models';

@Component({
  selector: 'app-watchlist',
  imports: [RouterLink],
  templateUrl: './watchlist.html',
  styleUrl: './watchlist.css'
})
export class Watchlist implements OnInit {
  private movieService = inject(MovieService);
  private router = inject(Router);
  auth = inject(AuthService);

  items = signal<WatchlistItem[]>([]);
  loading = signal(true);

  pendingItems = computed(() =>
    this.items().filter((item) => item.status === 'pending')
  );

  watchedItems = computed(() =>
    this.items().filter((item) => item.status === 'watched')
  );

  ngOnInit() {
    this.loadWatchlist();
  }

  loadWatchlist() {
    this.loading.set(true);
    this.movieService.getWatchlist().subscribe({
      next: (data) => {
        this.items.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        if (err.status === 401) {
          this.router.navigate(['/login']);
        }
      }
    });
  }

  toggleStatus(item: WatchlistItem) {
    const newStatus = item.status === 'pending' ? 'watched' : 'pending';
    this.movieService.saveToWatchlist(item.movie._id, newStatus).subscribe({
      next: () => this.loadWatchlist()
    });
  }

  removeItem(movieId: string) {
    this.movieService.removeFromWatchlist(movieId).subscribe({
      next: () => this.loadWatchlist()
    });
  }
}