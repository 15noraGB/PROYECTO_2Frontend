import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie';
import { AuthService } from '../../services/auth';
import { Movie } from '../../models/cinetrack.models';

@Component({
  selector: 'app-catalog',
  imports: [FormsModule, RouterLink],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css'
})
export class Catalog implements OnInit {
  private movieService = inject(MovieService);
  auth = inject(AuthService);

  movies = signal<Movie[]>([]);
  loading = signal(true);
  searchTerm = '';
  selectedGenre = '';

  // Estado para el formulario de crear nueva película
  showAddForm = signal(false);
  newMovie = {
    title: '',
    year: new Date().getFullYear(),
    genre: '',
    director: '',
    synopsis: ''
  };
  formError = signal('');

  ngOnInit() {
    this.loadMovies();
  }

  loadMovies() {
    this.loading.set(true);
    this.movieService.getMovies(this.searchTerm, this.selectedGenre).subscribe({
      next: (data) => {
        this.movies.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  clearFilters() {
    this.searchTerm = '';
    this.selectedGenre = '';
    this.loadMovies();
  }

  createMovie() {
    this.formError.set('');
    this.movieService.createMovie(this.newMovie).subscribe({
      next: () => {
        this.newMovie = {
          title: '',
          year: new Date().getFullYear(),
          genre: '',
          director: '',
          synopsis: ''
        };
        this.showAddForm.set(false);
        this.loadMovies();
      },
      error: (err) => {
        this.formError.set(err.error?.error || 'Error al guardar la película');
      }
    });
  }
}