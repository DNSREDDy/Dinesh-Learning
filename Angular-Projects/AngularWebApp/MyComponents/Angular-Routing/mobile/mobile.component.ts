import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TestService } from '../../../MyServices/test.service';

@Component({
  selector: 'app-mobile',
  templateUrl: './mobile.component.html',
  styleUrls: ['./mobile.component.css'],
})
export class MobileComponent implements OnInit {
  constructor(private route: ActivatedRoute, private ts: TestService) {}
  mDetails: any;
  mId: any = null;
  /**
   * The OnInit lifecycle hook is called when the component is initialized.
   * In this case, we use it to get the product details from the route parameters.
   */
  ngOnInit(): void {
    /**
     * The ActivatedRoute is an Angular Service that provides a way to access the
     * current route and its parameters. We use it to get the id of the product
     * from the route parameters.
     */
    this.route.paramMap.subscribe((params) => {
      /**
       * The get() method of the ParamMap returns the value of the given parameter.
       * We use it to get the id of the product from the route parameters.
       * It is defined as id in the routes array in app module.
       *
       * Route parameters are parameters that are passed to the component via the URL.
       * For example, in the route '/mobile/:id', the :id is a route parameter.
       * The id is passed to the component as a parameter and can be accessed
       * in the component via the ActivatedRoute.
       */
      this.mId = params.get('id');
      /**
       * The find() method of the Array returns the first element in the array
       * that matches the given condition. We use it to get the product details
       * from the array of products in the TestService.
       */
      this.mDetails = this.ts.MyProducts.find((m) => m.id == this.mId);
    });
  }
}
