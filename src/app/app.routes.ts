import { Routes } from '@angular/router';

export const routes: Routes = [
  // Redirección por defecto
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Auth
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/components/register/register.component').then(m => m.RegisterComponent)
  },

  // Tickets (página principal después del login)
  {
    path: 'tickets',
    loadComponent: () =>
      import('./features/tickets/pages/tickets-page.component').then(m => m.TicketsPageComponent)
  },

  // Clientes
  {
    path: 'clients',
    loadComponent: () =>
      import('./features/clients/pages/clients-page.component').then(m => m.ClientsPageComponent)
  },

  // Categorías
  {
    path: 'categories',
    loadComponent: () =>
      import('./features/categories/pages/categories-page.component').then(m => m.CategoriesPageComponent)
  },

  // Ruta no encontrada -> redirige a login
  { path: '**', redirectTo: 'login', pathMatch: 'full' }
];
