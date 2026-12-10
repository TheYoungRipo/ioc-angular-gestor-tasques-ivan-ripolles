import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { CatalogComponent } from './pages/catalog/catalog.component';
import { TaskDetailComponent } from './pages/task-detail/task-detail.component';
import { LoginComponent } from './pages/login/login.component';
import { ManagementComponent } from './pages/management/management.component';

export const routes: Routes = [
  { path: '', redirectTo: 'tasques', pathMatch: 'full' },
  { path: 'tasques', component: CatalogComponent, title: 'Tasques' },
  { path: 'tasques/:id', component: TaskDetailComponent, title: 'Detall de la tasca' },
  { path: 'login', component: LoginComponent, title: 'Accés' },
  { path: 'gestio', component: ManagementComponent, canActivate: [authGuard], title: 'Gestió' },
  {
    path: 'ajuda',
    loadChildren: () => import('./pages/help/help.routes').then(m => m.HELP_ROUTES)
  },
  { path: '**', redirectTo: 'tasques' }
];
