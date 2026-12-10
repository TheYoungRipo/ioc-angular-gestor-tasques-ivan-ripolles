import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { distinctUntilChanged, map, shareReplay } from 'rxjs';
import { TaskFilterComponent } from '../../components/task-filter/task-filter.component';
import { TaskListComponent } from '../../components/task-list/task-list.component';
import { Task } from '../../models/task.model';
import { SearchCriteria, TaskService } from '../../services/task.service';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [AsyncPipe, TaskFilterComponent, TaskListComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss'
})
export class CatalogComponent {
  private taskService = inject(TaskService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  readonly tasks$ = this.taskService.tasks$;
  readonly loading$ = this.taskService.loading$;
  readonly error$ = this.taskService.error$;

  private readonly criteria$ = this.route.queryParamMap.pipe(
    map(params => ({
      text: params.get('q') ?? '',
      category: params.get('categoria') ?? ''
    })),
    distinctUntilChanged((a, b) => a.text === b.text && a.category === b.category),
    shareReplay({ bufferSize: 1, refCount: true })
  );
  readonly criteria = toSignal(this.criteria$, {
    initialValue: { text: '', category: '' }
  });

  constructor() {
    this.criteria$.pipe(takeUntilDestroyed()).subscribe(criteria => {
      this.taskService.search(criteria);
    });
  }

  onFilterChange(criteria: SearchCriteria): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: criteria.text || null,
        categoria: criteria.category || null
      }
    });
  }

  onResetFilter(): void {
    this.onFilterChange({ text: '', category: '' });
  }

  onRetry(): void {
    this.taskService.retryLastQuery();
  }

  handleTaskSelected(task: Task): void {
    void this.router.navigate(['/tasques', task.id], {
      queryParams: {
        q: this.criteria().text || null,
        categoria: this.criteria().category || null,
        tab: 'detall'
      }
    });
  }
}
