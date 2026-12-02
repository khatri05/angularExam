import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { OverdueDirective } from '../../directive/overdue.directive';

interface TaskItem {
  id: number;
  title: string;
  dueDate: string;
}

@Component({
  selector: 'app-question13',
  standalone: true,
  imports: [DatePipe,OverdueDirective],
  templateUrl: './question13.component.html',
  styleUrl: './question13.component.css'
})
export class Question13Component {
  tasks : TaskItem[] = [
    { id: 1, title: 'Complete Angular Project', dueDate: '2024-06-15' },
    { id: 2, title: 'Prepare for Exam', dueDate: '2024-06-20' },
    { id: 3, title: 'Submit Assignment', dueDate: '2024-06-25' }
  ]
}
