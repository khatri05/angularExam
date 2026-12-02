import { NgClass } from '@angular/common';
import { Component } from '@angular/core';

interface StudentMarks {
  id: number;
  name: string;
  marks: number;
}

@Component({
  selector: 'app-question14',
  standalone: true,
  imports: [NgClass],
  templateUrl: './question14.component.html',
  styleUrl: './question14.component.css'
})
export class Question14Component {
  students: StudentMarks[] = [
    {id: 1, name: 'Alice', marks: 15},
    {id: 2, name: 'Bob', marks: 92},
    {id: 3, name: 'Charlie', marks: 18},
    {id: 4, name: 'David', marks: 95},
    {id: 5, name: 'Eve', marks: 88}
  ]
}
