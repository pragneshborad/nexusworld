import { Injectable, inject, signal } from '@angular/core';
import { Observable, of, tap, catchError, map } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

import { jwtDecode } from "jwt-decode";

interface LoginResponse {
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/auth`;

  #isLoggedIn = signal<boolean>(this.getToken() !== null);
  public readonly isLoggedIn = this.#isLoggedIn.asReadonly();

  constructor() { }

  login(email: string, password: string): Observable<boolean> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, { email, password })
      .pipe(
        tap(response => {
          localStorage.setItem('authToken', response.token);
          this.#isLoggedIn.set(true);
        }),
        map(() => true), // Correctly transform the stream to return true
        catchError(() => of(false))
      );
  }

  logout(): void {
    localStorage.removeItem('authToken');
    this.#isLoggedIn.set(false);
  }

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  getUserRole(): string | null {
    const token = this.getToken();
    if (token) {
      const decodedToken: any = jwtDecode(token);
      return decodedToken.role;
    }
    return null;
  }

  register(name: string, email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, { name, email, password });
  }
}
