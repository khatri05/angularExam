import { Component, OnInit } from '@angular/core';
import { StudentRecord, StudentService } from '../../services/student.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-question19',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './question19.component.html',
  styleUrl: './question19.component.css'
})
export class Question19Component implements OnInit {
  students: StudentRecord[] = []

  constructor(private studentServices: StudentService) {}

  ngOnInit(): void {
    this.students = this.studentServices.getAllStudents();
  }
}
