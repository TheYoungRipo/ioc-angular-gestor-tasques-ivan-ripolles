import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { TaskFilterComponent } from './components/task-filter/task-filter.component';
import { TaskListComponent } from './components/task-list/task-list.component';
import { Task } from './models/task.model';
import { SearchCriteria, TaskService } from './services/task.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AsyncPipe, DatePipe, TaskFilterComponent, TaskListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  private taskService = inject(TaskService);

  readonly appName = 'Gestor de Tasques (RA3 - Serveis)';
  readonly tasks$ = this.taskService.tasks$;
  readonly loading$ = this.taskService.loading$;
  readonly error$ = this.taskService.error$;

  selectedTask: Task | null = null;

  onFilterChange(criteria: SearchCriteria): void {
    this.taskService.search(criteria);
  }

  onResetFilter(): void {
    this.taskService.search({ text: '', category: '' });
    this.selectedTask = null;
  }

  onRetry(): void {
    this.taskService.retryLastQuery();
  }

  handleTaskSelected(task: Task): void {
    this.selectedTask = task;
  }
}
