import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then(m => m.LoginPage),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register.page').then(m => m.RegisterPage),
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.page').then(m => m.HomePage),
  },
  {
    path: 'events',
    loadComponent: () =>
      import('./pages/events/events.page').then(m => m.EventsPage),
  },
  {
    path: 'add-event',
    loadComponent: () =>
      import('./pages/add-event/add-event.page').then(m => m.AddEventPage),
  },
];