import { Component, Input } from '@angular/core';

export interface Student {
  photo : string;
  name : string;
  course : string;
  marks : number;
}

@Component({
  selector: 'app-childquestion7',
  standalone: true,
  imports: [],
  templateUrl: './childquestion7.component.html',
  styleUrl: './childquestion7.component.css'
})
export class Childquestion7Component {
  @Input({ required: true }) student!: Student;
}
