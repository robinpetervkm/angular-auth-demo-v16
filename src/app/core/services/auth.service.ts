import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { User, AuthResponse } from '../../shared/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private currentUserSubject = new BehaviorSubject<User | null>(
    this.getUserFromStorage(),
  );

  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<AuthResponse> {
    // Mocking API call for learning purposes
    // In a real app: return this.http.post<AuthResponse>('/api/login', { username, password });
    return of({
      token: 'mock-jwt-token-12345',
      refreshToken: 'mock-refresh-token-67890',
      user: {
        username: username,
        role: username === 'admin' ? ('ADMIN' as const) : ('USER' as const),
        token: 'mock-jwt-token-12345',
        refreshToken: 'mock-refresh-token-67890',
      },
    }).pipe(
      tap((res) => {
        localStorage.setItem(this.TOKEN_KEY, JSON.stringify(res.user));
        this.currentUserSubject.next(res.user);
      }),
    );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.currentUserSubject.next(null);
  }

  getToken(): string | null {
    const user = this.getUserFromStorage();
    return user ? user.token : null;
  }

  getRefreshToken(): string | null {
    const user = this.getUserFromStorage();
    return user ? user.refreshToken || null : null;
  }

  isAuthenticated(): boolean {
    return !!this.getUserFromStorage();
  }

  refreshToken(): Observable<AuthResponse> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      return throwError(() => new Error('No refresh token available'));
    }

    // Mocking API call: in a real app: return this.http.post<AuthResponse>('/api/refresh', { refreshToken });
    return of({
      token: 'mock-jwt-token-new-56789',
      refreshToken: 'mock-refresh-token-67890',
      user: {
        username: this.currentUserSubject.value?.username || 'unknown',
        role: this.currentUserSubject.value?.role || 'USER',
        token: 'mock-jwt-token-new-56789',
        refreshToken: 'mock-refresh-token-67890',
      },
    }).pipe(
      tap((res) => {
        localStorage.setItem(this.TOKEN_KEY, JSON.stringify(res.user));
        this.currentUserSubject.next(res.user);
      }),
    );
  }

  getUserRole(): string | null {
    const user = this.getUserFromStorage();
    return user ? user.role : null;
  }

  private getUserFromStorage(): User | null {
    const userJson = localStorage.getItem(this.TOKEN_KEY);
    if (userJson) return JSON.parse(userJson);
    return null;
  }
}
