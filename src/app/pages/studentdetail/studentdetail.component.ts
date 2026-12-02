import { Component, OnInit } from '@angular/core';
import { StudentRecord, StudentService } from '../../services/student.service';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-studentdetail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './studentdetail.component.html',
  styleUrl: './studentdetail.component.css'
})
export class StudentdetailComponent implements OnInit{
  student?: StudentRecord
  StudentId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private studentSerivce : StudentService
  ){}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.StudentId = Number(idParam)
    this.student = this.studentSerivce.getStudentByID(this.StudentId);
  }
}
