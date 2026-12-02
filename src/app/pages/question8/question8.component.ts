import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface StudentItem {
  id: number;
  name: string;
  course: string;
}

@Component({
  selector: 'app-question8',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './question8.component.html',
  styleUrl: './question8.component.css'
})
export class Question8Component {
  showList: boolean = true;
  students: StudentItem[] = [
    { id: 1, name: 'John Doe', course: 'MCA' },
    { id: 2, name: 'Jane Smith', course: 'MCA' },
    { id: 3, name: 'Alice Johnson', course: 'iMCA' },
    { id: 4, name: 'Bob Brown', course: 'BCA' },
    { id: 5, name: 'Charlie Davis', course: 'MCA' }
  ]
}
