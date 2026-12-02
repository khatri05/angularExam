import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-question9',
  standalone: true,
  imports: [],
  templateUrl: './question9.component.html',
  styleUrl: './question9.component.css'
})
export class Question9Component {
  statusMessage: string = '';

  products : Product[] = [
    { id: 1, name: 'Wireless Mouse', price: 799},
    { id: 2, name: 'Mechanical Keyboard', price: 2499},
    { id: 3, name: 'HD Monitor', price: 10999},
    { id: 4, name: 'USB-C Hub', price: 1499},
    { id: 5, name: 'External SSD', price: 6999}
  ]

  buyNow(product: Product) : void {
    console.log('Buy Now clicked for product: ', product.name);
    this.statusMessage = `You selected "${product.name}" (₹${product.price}) to buy.`;
  }
}
