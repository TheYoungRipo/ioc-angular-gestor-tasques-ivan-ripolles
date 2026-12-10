import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';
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
  readonly tasks$ = this.taskService.tasks$;
  readonly loading$ = this.taskService.loading$;
  readonly error$ = this.taskService.error$;

  onFilterChange(criteria: SearchCriteria): void {
    this.taskService.search(criteria);
  }

  onResetFilter(): void {
    this.taskService.search({ text: '', category: '' });
  }

  onRetry(): void {
    this.taskService.retryLastQuery();
  }

  handleTaskSelected(task: Task): void {
    void this.router.navigate(['/tasques', task.id]);
  }
}
