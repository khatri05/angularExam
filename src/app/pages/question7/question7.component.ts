import { Component } from '@angular/core';
import { Childquestion7Component, Student } from '../childquestion7/childquestion7.component';

@Component({
  selector: 'app-question7',
  standalone: true,
  imports: [Childquestion7Component],
  templateUrl: './question7.component.html',
  styleUrl: './question7.component.css'
})
export class Question7Component {
  students : Student[] = [
    {
      photo: 'path/to/student1.jpg',
      name: 'John Doe',
      course: 'BCA',
      marks: 85
    },
    {
      photo: 'path/to/student2.jpg',
      name: 'Jane Smith',
      course: 'MCA',
      marks: 92
    },
    {
      photo: 'path/to/student3.jpg',
      name: 'Alice Johnson',
      course: 'iMCA',
      marks: 78
    }
  ]
}
