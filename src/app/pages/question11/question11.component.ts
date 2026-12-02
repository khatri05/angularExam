import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component } from '@angular/core';

interface ProductItem {
  id: number;
  name: string;
  price: number;
  joiningDate: string | Date;
}

@Component({
  selector: 'app-question11',
  standalone: true,
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './question11.component.html',
  styleUrl: './question11.component.css'
})
export class Question11Component {
  products : ProductItem[] = [
    { id: 1, name: 'Wireless Mouse', price: 799, joiningDate: new Date('2023-01-15') },
    { id: 2, name: 'Mechanical Keyboard', price: 2499, joiningDate: new Date('2023-02-20') },
    { id: 3, name: 'HD Monitor', price: 10999, joiningDate: new Date('2023-03-10') }
  ]
}
