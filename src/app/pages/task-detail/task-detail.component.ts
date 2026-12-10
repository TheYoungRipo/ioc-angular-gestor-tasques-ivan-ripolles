import { Component, computed, inject } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, distinctUntilChanged, map, of, startWith, switchMap } from 'rxjs';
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
      <a routerLink="/tasques" [queryParams]="catalogParams()">Tornar al catàleg</a>
      <h2>Detall de la tasca</h2>
      @if (state$ | async; as state) {
        @if (state.loading) {
          <p role="status">Carregant la tasca...</p>
        } @else if (state.error) {
          <p role="alert">{{ state.error }}</p>
        } @else if (state.task; as task) {
          <h3>{{ task.titol }}</h3>
          <nav class="tabs" aria-label="Seccions del detall">
            <a [routerLink]="[]" [queryParams]="{ tab: 'detall' }" queryParamsHandling="merge"
              [class.active]="tab() === 'detall'" [attr.aria-current]="tab() === 'detall' ? 'page' : null">Detall</a>
            <a [routerLink]="[]" [queryParams]="{ tab: 'planificacio' }" queryParamsHandling="merge"
              [class.active]="tab() === 'planificacio'" [attr.aria-current]="tab() === 'planificacio' ? 'page' : null">Planificació</a>
          </nav>
          @if (tab() === 'detall') {
            <section aria-label="Informació de la tasca">
              <p>{{ task.descripcio }}</p>
              <p><strong>Categoria:</strong> {{ task.categoria }}</p>
              <p><strong>Estat:</strong> {{ task.estat }}</p>
            </section>
          } @else {
            <section aria-label="Planificació de la tasca">
              <p><strong>Data límit:</strong> {{ task.data | date:'dd/MM/yyyy' }}</p>
              <p><strong>Hores estimades:</strong> {{ task.hores }}</p>
            </section>
          }
        }
      }
    </section>
  `,
  styles: [`
    .detail { padding: 1rem; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; }
    .tabs { display: flex; flex-wrap: wrap; gap: .5rem; border-bottom: 1px solid #cbd5e1; padding-bottom: .5rem; }
    .tabs a { padding: .5rem .75rem; background: #e2e8f0; color: #1e3a8a; text-decoration: none; border-radius: 4px; }
    .tabs a.active { background: #1e40af; color: #fff; font-weight: 700; }
  `]
})
export class TaskDetailComponent {
  private route = inject(ActivatedRoute);
  private taskService = inject(TaskService);
  private readonly query = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap
  });
  readonly tab = computed(() => this.query().get('tab') === 'planificacio' ? 'planificacio' : 'detall');
  readonly catalogParams = computed(() => ({
    q: this.query().get('q'),
    categoria: this.query().get('categoria')
  }));

  readonly state$ = this.route.paramMap.pipe(
    map(params => params.get('id') ?? ''),
    distinctUntilChanged(),
    switchMap(id => this.taskService.getTaskById(id).pipe(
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
