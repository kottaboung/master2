import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="auth-layout">
      <section class="auth-layout__panel">
        <h1 class="auth-layout__title">Ecommerce Auth</h1>
        <p class="auth-layout__subtitle">JWT-based sign in and registration flow.</p>
      </section>

      <section class="auth-layout__content">
        <router-outlet />
      </section>
    </div>
  `
})
export class AuthLayoutComponent {}
