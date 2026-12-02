import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Quetion2Component } from './pages/quetion2/quetion2.component';
import { Quetion4Component } from './pages/quetion4/quetion4.component';
import { Question5Component } from './pages/question5/question5.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RouterLink,RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ExamUni';
}
