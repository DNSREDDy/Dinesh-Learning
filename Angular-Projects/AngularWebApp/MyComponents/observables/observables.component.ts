import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-observables',
  templateUrl: './observables.component.html',
  styleUrls: ['./observables.component.css'],
})
export class ObservablesComponent {
  products: Observable<any>;

  /**
   * The constructor is called when the component is created.
   * It is used to initialize the properties of the component.
   * @param http The HttpClient is used to make a GET request to the API.
   */
  constructor(private http: HttpClient) {
    /**
     * The products property is an Observable that is used to handle the asynchronous operation.
     * The Observable is created by calling the get() method of the HttpClient.
     * The get() method returns an Observable that emits the response from the API.
     */
    this.products = this.http.get('https://fakestoreapi.com/products?limit=5');

    /**
     * The subscribe() method is used to subscribe to the Observable and handle the response.
     * The subscribe() method takes an object with three properties:
     * - next: a function that is called when the Observable emits a value.
     * - error: a function that is called when the Observable emits an error.
     * - complete: a function that is called when the Observable completes.
     */
    this.products.subscribe({
      /**
       * The next property is a function that is called when the Observable emits a value.
       * The function takes one argument, which is the value emitted by the Observable.
       * @param data The value emitted by the Observable.
       */
      next: (data) => console.log(data),

      /**
       * The error property is a function that is called when the Observable emits an error.
       * The function takes one argument, which is the error emitted by the Observable.
       * @param error The error emitted by the Observable.
       */
      error: (error) => console.log(error),

      /**
       * The complete property is a function that is called when the Observable completes.
       */
      complete: () => console.log('completed'),
    });
  }

  myObs1 = new Observable((obData) => {
    obData.next('Hiii Dinesh');
    obData.next(123);
    obData.error('Something went wrong');
    obData.complete();
  });

   myObData: any;

  SubScribeTomyObs1() {
    this.myObs1.subscribe({
      next: (data) => {
        console.log(data);
        this.myObData = data;
      },
      error: (error) => {console.log(error)},
      complete: () => {console.log('completed')}
    });
  }

  // SubScribeTomyObs1() {
  //   this.myObs1.subscribe(
  //     (data) => {
  //       console.log(data);
  //       this.myObData = data;
  //     },
  //     (error) => console.log(error),
  //     () => console.log('completed')
  //   );
  // }
}

//Observables are used to handle asynchronous operations.
//i.e, when calling http request, other steps have to wait untill the request gets the the result.
//To skip waiting time, We use Observable
