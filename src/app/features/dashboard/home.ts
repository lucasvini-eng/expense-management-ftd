import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../core/models/auth.models';
import { apiErrorMessage } from '../../core/services/api-error';
import { AuthService } from '../../core/services/auth.service';

/** Tela provisória de teste; o dashboard financeiro é a Fase 4 do projeto. */
@Component({
  selector: 'app-home',
  template: `
    <main>
      <section>
        <p class="alert info" role="status">
          <span aria-hidden="true">✓</span> {{ auth.successMessage() ?? 'Você está conectado.' }}
        </p>
        @if (user(); as u) {
          <h1>Olá, {{ u.name }}</h1>
          <p>{{ u.email }}</p>
          @for (company of u.companies; track company.id) {
            <p>
              <strong>{{ company.name }}</strong>
            </p>
          }
        } @else if (error()) {
          <p class="error" role="alert">{{ error() }}</p>
        } @else {
          <p>Carregando seus dados…</p>
        }
        <button class="primary" type="button" (click)="logout()">Sair</button>
      </section>
    </main>
  `,
  styles: `
    main {
      display: grid;
      place-items: center;
      min-height: 100dvh;
      padding: 20px;
    }
    section {
      width: 100%;
      max-width: 424px;
      text-align: center;
    }
    h1 {
      margin: 8px 0;
      overflow-wrap: anywhere;
    }
    .alert {
      font-weight: 600;
    }
    button {
      margin-top: 24px;
    }
  `,
})
export class Home implements OnDestroy {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly user = signal<User | null>(null);
  protected readonly error = signal<string | null>(null);

  constructor() {
    this.auth.me().subscribe({
      next: (user) => this.user.set(user),
      error: (e: HttpErrorResponse) => this.error.set(apiErrorMessage(e)),
    });
  }

  protected logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/auth/login');
  }

  ngOnDestroy(): void {
    this.auth.successMessage.set(null);
  }
}
