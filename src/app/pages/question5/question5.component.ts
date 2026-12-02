import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

enum Course{
  BCA = 'Bachelor of Computer Applications',
  MCA = 'Master of Computer Applications',
  iMCA = 'Integrated Master of Computer Applications',
  BCA_Hons = 'Bachelor of Computer Applications (Hons)'
}

@Component({
  selector: 'app-question5',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './question5.component.html',
  styleUrl: './question5.component.css'
})
export class Question5Component {
  courseList : Course[] = Object.values(Course)
  selectedCourse: Course | '' = '';
}
