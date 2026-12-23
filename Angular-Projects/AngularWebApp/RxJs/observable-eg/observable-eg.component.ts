import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-observable-eg',
  templateUrl: './observable-eg.component.html',
  styleUrls: ['./observable-eg.component.css'],
})
export class ObservableEgComponent implements OnInit {
  //RxJs Library is used to simplify Async operations  such as Http Calls, network calls.
  //Observables : Used to handle Async operations in simple manner
  products!: Observable<any>;
  constructor(private http: HttpClient) {
    this.products = this.http.get('https://fakestoreapi.com/products?limit=5');
  }
  myProducts: any[] = [];

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this.products.subscribe({
      next(data: any) {
        //  this.myProducts = console.log(data);
      },
      error: (error) => console.log(error),
      complete: () => console.log('completed'),
    });
  }
}
