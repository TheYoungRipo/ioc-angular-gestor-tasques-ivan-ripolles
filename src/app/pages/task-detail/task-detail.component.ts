import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

interface DetailState {
  loading: boolean;
  task: Task | null;
  error: string | null;
}

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [AsyncPipe, DatePipe, RouterLink],
  template: `
    <section class="detail">
      <a routerLink="/tasques">Tornar al catàleg</a>
      <h2>Detall de la tasca</h2>
      @if (state$ | async; as state) {
        @if (state.loading) {
          <p role="status">Carregant la tasca...</p>
        } @else if (state.error) {
          <p role="alert">{{ state.error }}</p>
        } @else if (state.task; as task) {
          <h3>{{ task.titol }}</h3>
          <p>{{ task.descripcio }}</p>
          <p><strong>Categoria:</strong> {{ task.categoria }}</p>
          <p><strong>Estat:</strong> {{ task.estat }}</p>
          <p><strong>Data:</strong> {{ task.data | date:'dd/MM/yyyy' }}</p>
          <p><strong>Hores estimades:</strong> {{ task.hores }}</p>
        }
      }
    </section>
  `,
  styles: ['.detail { padding: 1rem; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; }']
})
export class TaskDetailComponent {
  private route = inject(ActivatedRoute);
  private taskService = inject(TaskService);

  readonly state$ = this.route.paramMap.pipe(
    switchMap(params => this.taskService.getTaskById(params.get('id') ?? '').pipe(
      map(task => ({ loading: false, task, error: null }) as DetailState),
      startWith({ loading: true, task: null, error: null } as DetailState),
      catchError(() => of<DetailState>({
        loading: false,
        task: null,
        error: 'No s’ha pogut trobar la tasca a l’API.'
      }))
    ))
  );
}
