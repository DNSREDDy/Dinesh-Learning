import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TestService } from '../../../MyServices/test.service';

@Component({
  selector: 'app-all-products',
  templateUrl: './all-products.component.html',
  styleUrls: ['./all-products.component.css'],
})
export class AllProductsComponent {
  products: any = [];

  constructor(private ps: TestService, private ar: ActivatedRoute) {
    // Query parameters in Angular are a way to pass data to a component via the URL.
    //  For example, in the route '/mobile?category=mobiles', the id is a query parameter.
    //  The id can be accessed in the component via the ActivatedRoute.
    // In this example, we are using the ActivatedRoute service to access query parameters.
    // The queryParamMap is an Observable that provides a map of the query parameters.
    // We subscribe to this Observable to get the query parameters whenever they change.
    //This gets the list of Query Parameters and based on that, we are filtering the products.

    this.ar.queryParamMap.subscribe((qParams) => {
      // The get() method is used to retrieve the value of a specific query parameter.
      let cat = qParams.get('category');

      // If a 'category' query parameter is present, we filter products based on it.
      // Otherwise, we display all products.
      this.products = cat
        ? this.ps.MyProducts.filter((p) => p.category == cat)
        : this.ps.MyProducts;
    });
    this.ar.queryParamMap.subscribe((qParams) => {
      let cat = qParams.get('category');
      this.products = cat
        ? ps.MyProducts.filter((p) => p.category == cat)
        : ps.MyProducts;
    });
  }
}

//  ngOnInit(){
//     if(category)
//     {
//       console.log(category);
//        this.products =  this.ps.MyProducts.filter(
//           (p , i , parr) => { return p.category == category}
//         )
//         console.log(this.products);
//     }
//     else
//     {
//       this.products = this.ps.MyProducts;
//       console.log(this.products);
//     }
//console.log(category+''+ this.products);
//}
