import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  Product:any = {
    'Name':'Samsung Tv',
    'Price': 25000.50,
    'Stock':true
  }
  TableHeight = 200;
  TableBorder = 1;
}