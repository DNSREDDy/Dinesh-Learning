import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import {
  of,
  from,
  range,
  interval,
  fromEvent,
  Observable,
  take,
  debounceTime,
  merge,
} from 'rxjs';

@Component({
  selector: 'app-creation-op-eg',
  templateUrl: './creation-op-eg.component.html',
  styleUrls: ['./creation-op-eg.component.css'],
})

//Creation operators are used to create the Observable data.
export class CreationOpEgComponent implements OnInit, AfterViewInit {
  //Converts the arguments to an observable sequence.Emit the each comma separated as one value
  /**
   * The of() operator in RxJS is used to create an Observable from a set of arguments.
   * It takes the arguments and emits each one as a separate value.
   * Here, it emits each of the arguments as separate values.
   */
  ofObservable: Observable<any> = of(1, 2, 3, 4, 5, [
    'D',
    'I',
    'N',
    'E',
    'S',
    'H',
  ]);

  /**
   * The from() operator in RxJS is used to create an Observable from an array, string, or iterable object.
   * It takes an array, string, or iterable object as an argument and emits each of the elements as separate values.
   * Here, it takes an array and emits each of the elements as separate values.
   */
  fromObservable: Observable<any> = from([1, 2, 3, 4, 5]);

  /**
   * Converts given range into Observable data using the range() operator.
   * The range() function accepts two arguments: the starting number and the count of numbers to emit.
   * Here, it starts from 11 and emits 5 sequential numbers (11, 12, 13, 14, 15).
   */
  rangeObservable: Observable<number> = range(11, 5);

  /**
   * The interval() operator in RxJS is used to create an Observable that emits a sequence of numbers
   * at specified intervals. Here, it emits a number every 1000 milliseconds (1 second).
   * The take() operator is used to limit the number of emissions to 5, after which the subscription
   * will be automatically unsubscribed.
   */
  intervalObservable: Observable<number> = interval(1000).pipe(take(5));

  /**
   * The merge operator in RxJS is used to combine multiple observables into a single observable.
   */
  mergeOperator: Observable<any> = merge(
    this.fromObservable,
    this.rangeObservable
  );

  @ViewChild('inputVal') val!: any;
  /**
   * fromeventObservable = fromEvent(this.val,'keyup')
   *
   * fromEvent() operator is used to create an observable from a DOM event.
   * It takes 2 arguments. 1st is the element (this.val.nativeElement) and 2nd is the event to listen (keyup).
   * It emits the values when key is entered in the input box.
   */

  ngOnInit(): void {
    // this.ofObservable.subscribe((data) => console.log(data));

    // this.fromObservable.subscribe((data) => console.log(data));

    // this.rangeObservable.subscribe((data) => console.log(data));

    // this.intervalObservable.subscribe((data) => console.log(data));

    this.mergeOperator.subscribe((data) => console.log(data));
  }

  ngAfterViewInit() {
    /**
     * debounceTime operator is used to control the rate of emissions from an observable
     * by delaying emissions
     * Eg: Here, Its start the timer when 1st key entered in input box and wait upto 3sec and
     *    emit the values. and again start the timer when key entered.
     *This helps to reduce the requests to the server.
     */
    fromEvent(this.val.nativeElement, 'keyup')
      .pipe(debounceTime(3000))
      .subscribe((data: any) => console.log(data.target.value));
  }
}
