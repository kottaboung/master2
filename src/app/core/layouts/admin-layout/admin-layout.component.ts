import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <div class="admin-layout">
      <aside class="admin-layout__sidebar">
        <a routerLink="/admin" class="admin-layout__brand">Admin</a>
        <nav class="admin-layout__nav">
          <a routerLink="/admin">Dashboard</a>
          <a routerLink="/admin/products">Products</a>
          <a routerLink="/admin/orders">Orders</a>
          <a routerLink="/admin/users">Users</a>
        </nav>
      </aside>

      <section class="admin-layout__content">
        <router-outlet />
      </section>
    </div>
  `
})
export class AdminLayoutComponent {}
