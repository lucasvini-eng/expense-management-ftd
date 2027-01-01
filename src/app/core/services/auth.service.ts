import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, finalize, map, shareReplay, tap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ApiResponse,
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  User,
} from '../models/auth.models';

interface Session {
  accessToken: string;
  refreshToken: string;
}

const STORAGE_KEY = 'em.session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly url = environment.apiUrl;
  private session: Session | null = readSession();
  private refreshing: Observable<string> | null = null;

  /** Mensagem de sucesso exibida na tela inicial logo após login ou cadastro. */
  readonly successMessage = signal<string | null>(null);

  get accessToken(): string | null {
    return this.session?.accessToken ?? null;
  }

  isAuthenticated(): boolean {
    return this.session !== null;
  }

  login(body: LoginRequest): Observable<AuthResponse> {
    return this.authenticate('login', body, 'Login efetuado com sucesso!');
  }

  register(body: RegisterRequest): Observable<AuthResponse> {
    return this.authenticate('register', body, 'Conta criada com sucesso! Você já está conectado.');
  }

  me(): Observable<User> {
    return this.http.get<ApiResponse<User>>(`${this.url}/users/me`).pipe(map((r) => r.data));
  }

  /**
   * Renova os tokens. Chamadas simultâneas compartilham a mesma requisição:
   * o backend revoga todas as sessões se um refresh token for reutilizado.
   */
  refresh(): Observable<string> {
    const refreshToken = this.session?.refreshToken;
    if (!refreshToken) return throwError(() => new Error('Sem sessão'));

    this.refreshing ??= this.http
      .post<ApiResponse<AuthResponse>>(`${this.url}/auth/refresh`, { refreshToken })
      .pipe(
        tap((r) => this.save(r.data)),
        map((r) => r.data.accessToken),
        catchError((error: HttpErrorResponse) => {
          if (error.status === 401) this.clear();
          return throwError(() => error);
        }),
        finalize(() => (this.refreshing = null)),
        shareReplay(1),
      );
    return this.refreshing;
  }

  logout(): void {
    const refreshToken = this.session?.refreshToken;
    this.clear();
    if (refreshToken) {
      // A sessão local já foi encerrada; uma falha aqui não impede a saída.
      this.http
        .post(`${this.url}/auth/logout`, { refreshToken })
        .subscribe({ error: () => undefined });
    }
  }

  private authenticate(
    path: 'login' | 'register',
    body: LoginRequest | RegisterRequest,
    message: string,
  ): Observable<AuthResponse> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.url}/auth/${path}`, body).pipe(
      map((r) => r.data),
      tap((data) => {
        this.save(data);
        this.successMessage.set(message);
      }),
    );
  }

  private save({ accessToken, refreshToken }: Session): void {
    this.session = { accessToken, refreshToken };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(this.session));
  }

  private clear(): void {
    this.session = null;
    this.successMessage.set(null);
    sessionStorage.removeItem(STORAGE_KEY);
  }
}

function readSession(): Session | null {
  try {
    const value = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null');
    return value?.accessToken && value?.refreshToken ? value : null;
  } catch {
    return null;
  }
}
