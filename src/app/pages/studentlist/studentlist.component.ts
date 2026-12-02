import { Component } from '@angular/core';
import { StudentRecord, StudentService } from '../../services/student.service';

@Component({
  selector: 'app-studentlist',
  standalone: true,
  imports: [],
  templateUrl: './studentlist.component.html',
  styleUrl: './studentlist.component.css'
})
export class StudentlistComponent {
  students : StudentRecord[] = [];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.students = this.studentService.getAllStudents();
  }

}
