import { ChangeDetectionStrategy, Component, Input, Output, EventEmitter } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Task } from '../../models/task.model';
import { TaskCardComponent } from '../task-card/task-card.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [ScrollingModule, TaskCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (tasks.length > 0) {
      <p class="scroll-hint">Llista virtualitzada: desplaça't per veure totes les tasques.</p>
      <cdk-virtual-scroll-viewport
        class="task-viewport"
        [itemSize]="itemSize"
        [minBufferPx]="itemSize"
        [maxBufferPx]="itemSize * 2"
        [style.height.px]="viewportHeight"
        aria-label="Llistat de tasques"
        tabindex="0">
        <app-task-card
          *cdkVirtualFor="let task of tasks; trackBy: trackById"
          [task]="task"
          (taskSelected)="onTaskSelected($event)">
        </app-task-card>
      </cdk-virtual-scroll-viewport>
    } @else {
      <div class="empty-state" role="status">
        <p>No s'ha trobat cap tasca amb els criteris de cerca seleccionats.</p>
      </div>
    }
  `,
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent {
  @Input({ required: true }) tasks: Task[] = [];
  @Output() selectTask = new EventEmitter<Task>();
  readonly itemSize = 192;

  get viewportHeight(): number {
    return Math.min(this.tasks.length, 3) * this.itemSize;
  }

  trackById(_index: number, task: Task): string | number {
    return task.id;
  }

  onTaskSelected(task: Task): void {
    this.selectTask.emit(task);
  }
}
