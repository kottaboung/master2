import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-shell-layout',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <div class="app-shell">
      <header class="app-shell__header">
        <a routerLink="/" class="app-shell__brand">Ecommerce</a>
        <nav class="app-shell__nav">
          <a routerLink="/">Store</a>
          <a routerLink="/auth/login">Login</a>
          <a routerLink="/admin">Admin</a>
        </nav>
      </header>

      <main class="app-shell__content">
        <router-outlet />
      </main>
    </div>
  `
})
export class ShellLayoutComponent {}
