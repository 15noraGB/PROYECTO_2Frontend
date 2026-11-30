import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { UserSession } from '../models/cinetrack.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api';

  currentUser = signal<UserSession | null>(null);

  register(data: { username: string; email: string; password: string }) {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  login(data: { username: string; password: string }) {
    return this.http.post<{ loggedIn: boolean; username: string }>(`${this.apiUrl}/login`, data).pipe(
      tap(() => this.checkSession().subscribe())
    );
  }

  checkSession() {
    return this.http.get<UserSession>(`${this.apiUrl}/me`).pipe(
      tap({
        next: (user) => this.currentUser.set(user),
        error: () => this.currentUser.set(null)
      })
    );
  }

  logout() {
    return this.http.post(`${this.apiUrl}/logout`, {}).pipe(
      tap(() => this.currentUser.set(null))
    );
  }
}