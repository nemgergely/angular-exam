import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes')
    .then(m => m.routes)
  },
  {
    path: 'data',
    loadChildren: () => import('./features/data/data.routes')
    .then(m => m.routes),
    canActivate: [authGuard]
  },
  {
    path: '', redirectTo: 'auth/login', pathMatch: 'full' 
  }
];
