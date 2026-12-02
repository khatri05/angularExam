import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface UserProfile {
  name: string;
  address: string;
  phone: string;
}

@Component({
  selector: 'app-question10',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './question10.component.html',
  styleUrl: './question10.component.css'
})
export class Question10Component {
  user: UserProfile = {
    name: 'Krishna Khatri',
    address: '14 Isanpur Road, Ahmedabad, Gujarat',
    phone: '9876543210'
  }
}
