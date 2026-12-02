import { Component } from '@angular/core';
interface Product{
  id:number;
  name:string;
  price:number;
  category:string;
}

@Component({
  selector: 'app-quetion4',
  standalone: true,
  imports: [],
  templateUrl: './quetion4.component.html',
  styleUrl: './quetion4.component.css'
})
export class Quetion4Component {
  products : Product[] = [
    {id:1, name:'Laptop', price:80000, category:'Electronics'},
    {id:2, name:'Mobile', price:30000, category:'Electronics'},
    {id:3, name:'Shirt', price:1500, category:'Clothing'},
    {id:4, name:'Jeans', price:2500, category:'Clothing'},
    {id:5, name:'Book', price:500, category:'Stationery'}
  ]
}
