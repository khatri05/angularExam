import { Component } from '@angular/core';
import { AbbrevPipe } from '../../custompipe/abbrev.pipe';

@Component({
  selector: 'app-question12',
  standalone: true,
  imports: [AbbrevPipe],
  templateUrl: './question12.component.html',
  styleUrl: './question12.component.css'
})
export class Question12Component {
  fullName: string = 'Krishna A Khatri';
  names: string[] = ['Krishna A Khatri', ' Bhavya A Khatri', 'Ajay Khatri']
}
