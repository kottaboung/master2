import { inject, Injectable, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

import { environment } from '../../../environments/environment';
import { ApiBaseService } from '../services/api-base.service';
import { LocalStorageService } from '../services/local-storage.service';
import { AuthTokens, CurrentUser, LoginRequest, LoginResponse } from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiBaseService);
  private readonly storage = inject(LocalStorageService);
  private readonly router = inject(Router);

  private readonly currentUserState = signal<CurrentUser | null>(this.storage.getItem<CurrentUser>(environment.storageKeys.currentUser));
  private readonly accessTokenState = signal<string | null>(this.storage.getItem<string>(environment.storageKeys.accessToken));
  private readonly refreshTokenState = signal<string | null>(this.storage.getItem<string>(environment.storageKeys.refreshToken));

  readonly currentUser = this.currentUserState.asReadonly();
  readonly accessToken = this.accessTokenState.asReadonly();
  readonly refreshToken = this.refreshTokenState.asReadonly();
  readonly isAuthenticated = computed(() => Boolean(this.accessTokenState()));
  readonly isAdmin = computed(() => this.currentUserState()?.role === 'ADMIN');

  login(payload: LoginRequest): Observable<LoginResponse> {
    return this.api.post<LoginResponse, LoginRequest>('login', payload, {
      baseUrl: environment.authBaseUrl
    }).pipe(
      tap((response) => {
        this.setSession(response.data.user, response.data.tokens);
      })
    );
  }

  setSession(user: CurrentUser, tokens: AuthTokens): void {
    this.currentUserState.set(user);
    this.accessTokenState.set(tokens.accessToken);
    this.refreshTokenState.set(tokens.refreshToken ?? null);

    this.storage.setItem(environment.storageKeys.currentUser, user);
    this.storage.setItem(environment.storageKeys.accessToken, tokens.accessToken);

    if (tokens.refreshToken) {
      this.storage.setItem(environment.storageKeys.refreshToken, tokens.refreshToken);
    } else {
      this.storage.removeItem(environment.storageKeys.refreshToken);
    }
  }

  clearSession(): void {
    this.currentUserState.set(null);
    this.accessTokenState.set(null);
    this.refreshTokenState.set(null);

    this.storage.removeItem(environment.storageKeys.currentUser);
    this.storage.removeItem(environment.storageKeys.accessToken);
    this.storage.removeItem(environment.storageKeys.refreshToken);
  }

  logout(): void {
    this.clearSession();
    void this.router.navigate(['/auth/login']);
  }

  hydrateSession(): void {
    this.currentUserState.set(this.storage.getItem<CurrentUser>(environment.storageKeys.currentUser));
    this.accessTokenState.set(this.storage.getItem<string>(environment.storageKeys.accessToken));
    this.refreshTokenState.set(this.storage.getItem<string>(environment.storageKeys.refreshToken));
  }
}
