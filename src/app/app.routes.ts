import { Routes } from '@angular/router';

import { adminGuard } from './core/auth/admin.guard';
import { authGuard } from './core/auth/auth.guard';
import { AdminLayoutComponent } from './core/layouts/admin-layout/admin-layout.component';
import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';
import { ShellLayoutComponent } from './core/layouts/shell-layout/shell-layout.component';
import { RoutePlaceholderComponent } from './shared/components/route-placeholder/route-placeholder.component';

export const appRoutes: Routes = [
  {
    path: '',
    component: ShellLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: RoutePlaceholderComponent,
        data: {
          title: 'Storefront shell',
          description: 'Public ecommerce routes will be lazy loaded here later.'
        }
      },
      {
        path: 'account',
        canActivate: [authGuard],
        component: RoutePlaceholderComponent,
        data: {
          title: 'Authenticated area',
          description: 'Example protected route behind JWT auth.'
        }
      }
    ]
  },
  {
    path: 'auth',
    component: AuthLayoutComponent,
    children: [
      {
        path: 'login',
        component: RoutePlaceholderComponent,
        data: {
          title: 'Login route',
          description: 'Auth pages are isolated in their own layout.'
        }
      },
      {
        path: 'register',
        component: RoutePlaceholderComponent,
        data: {
          title: 'Register route',
          description: 'Registration will be implemented in the auth feature later.'
        }
      }
    ]
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: RoutePlaceholderComponent,
        data: {
          title: 'Admin dashboard route',
          description: 'Admin feature routes stay separate from storefront routes.'
        }
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
