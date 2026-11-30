import { Routes } from '@angular/router';
import { Catalog } from './pages/catalog/catalog';
import { MovieDetail } from './pages/movie-detail/movie-detail';
import { Login } from './pages/login/login';
import { Watchlist } from './pages/watchlist/watchlist';

export const routes: Routes = [
  { path: '', component: Catalog },
  { path: 'movie/:id', component: MovieDetail },
  { path: 'login', component: Login },
  { path: 'watchlist', component: Watchlist },
  { path: '**', redirectTo: '' }
];