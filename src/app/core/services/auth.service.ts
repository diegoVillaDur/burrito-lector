import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { AuthResponse, User } from '../../shared/models/models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly TOKEN_KEY = 'burrito_token';
  private readonly USER_KEY = 'burrito_user';

  private _token = signal<string | null>(this.loadToken());
  private _user = signal<User | null>(this.loadUser());

  readonly isLoggedIn = computed(() => !!this._token());
  readonly currentUser = computed(() => this._user());
  readonly isAdmin = computed(() => this._user()?.rol === 'admin');
  readonly token = computed(() => this._token());

  constructor(private http: HttpClient, private router: Router) {}

  register(nombre: string, correo: string, clave: string) {
    return this.http.post(`${environment.apiUrl}/auth/register`, { nombre, correo, clave });
  }

  login(correo: string, clave: string) {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, { correo, clave }).pipe(
      tap(res => {
        localStorage.setItem(this.TOKEN_KEY, res.access_token);
        localStorage.setItem(this.USER_KEY, JSON.stringify(res.user));
        this._token.set(res.access_token);
        this._user.set(res.user);
      })
    );
  }

  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this._token.set(null);
    this._user.set(null);
    this.router.navigate(['/burritolector/login']);
  }

  private loadToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  private loadUser(): User | null {
    const u = localStorage.getItem(this.USER_KEY);
    return u ? JSON.parse(u) : null;
  }
}
