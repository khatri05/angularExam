import { Component } from '@angular/core';
import { StudentRecord, StudentService } from '../../services/student.service';
import { StudentlistComponent } from '../studentlist/studentlist.component';

@Component({
  selector: 'app-question15',
  standalone: true,
  imports: [StudentlistComponent],
  templateUrl: './question15.component.html',
  styleUrl: './question15.component.css'
})
export class Question15Component {
  students: StudentRecord[] = []

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.students = this.studentService.getAllStudents();
  }

  get averageMarks(): number {
    if (this.students.length === 0) {
      return 0;
    }
    const total = this.students.reduce((sum, s) => sum + s.marks, 0);
    return Math.round(total / this.students.length);
  }
}
