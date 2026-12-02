import { Injectable } from '@angular/core';

export interface StudentRecord {
  id: number;
  name: string;
  course: string;
  marks: number;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: StudentRecord[] = [
    { id: 1, name: 'Aarav Patel', course: 'BCA', marks: 88 },
    { id: 2, name: 'Diya Shah', course: 'MCA', marks: 92 },
    { id: 3, name: 'Rohan Mehta', course: 'iMCA', marks: 79 },
    { id: 4, name: 'Neha Joshi', course: 'BCA (Hons)', marks: 85 }
  ];

  getAllStudents(): StudentRecord[] {
    return this.students;
  }

  getStudentByID(id: number): StudentRecord | undefined {
    return this.students.find(student => student.id === id)
  }
}
