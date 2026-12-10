import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-management',
  standalone: true,
  imports: [AsyncPipe, RouterLink],
  template: `
    <section>
      <h2>Gestió de tasques</h2>
      <p>Sessió iniciada com a {{ auth.user() }}.</p>
      @if (tasks$ | async; as tasks) {
        <p><strong>Total de tasques:</strong> {{ tasks.length }}</p>
        <ul>
          @for (task of tasks; track task.id) {
            <li><a [routerLink]="['/tasques', task.id]">{{ task.titol }}</a> — {{ task.estat }}</li>
          }
        </ul>
      }
      <p><a routerLink="/tasques">Anar al catàleg de tasques</a></p>
      <button type="button" (click)="logout()">Tancar sessió</button>
    </section>
  `,
  styles: ['section { padding: 1rem; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; }']
})
export class ManagementComponent {
  readonly auth = inject(AuthService);
  private router = inject(Router);
  readonly tasks$ = inject(TaskService).allTasks$;

  logout(): void {
    this.auth.logout();
    void this.router.navigate(['/login']);
  }
}
