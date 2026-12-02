import { Component } from '@angular/core';

@Component({
  selector: 'app-question6',
  standalone: true,
  imports: [],
  templateUrl: './question6.component.html',
  styleUrl: './question6.component.css'
})
export class Question6Component {
  students = ['Alice', 'Bob', 'Charlie', 'David', 'Eve'];
  courses = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science'];
  TotalStudents = this.students.length;
  TotalCourses = this.courses.length;
}
