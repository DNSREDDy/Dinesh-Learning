import { Component,OnInit } from '@angular/core';
import { Observable, of  } from 'rxjs';
import { map, filter  } from 'rxjs/operators';

@Component({
  selector: 'app-transformation-op',
  templateUrl: './transformation-op.component.html',
  styleUrls: ['./transformation-op.component.css']
})
export class TransformationOpComponent implements OnInit{
//Transformation operators in RxJS are applied to observable streams
// to modify, transform, or manipulate the emitted data.

   numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
//The map operator transforms each value emitted by the source observable into a new value. 
//The filter operator emits only values that satisfy a provided condition. 


   /**
   * This observable emits the numbers from the numbers array, 
   * filters out the even numbers and multiplies the odd numbers by 2.
   */ 
   modifiedNumbers:Observable<number> = of(...this.numbers).pipe(
  // Filter out the even numbers
  filter((value) => {return value % 2 !== 0}), 
  // Multiply the odd numbers by 2
  map((oddValue) => {return oddValue * 2})     
);

//The pluck operator in RxJS is used to extract a specific property from each emitted object
// in an observable 
users = [
  { id: 1, name: 'Alice', username: 'alice123' },
  { id: 2, name: 'Bob', username: 'bob456' },
  { id: 3, name: 'Charlie', username: 'charlie789' }
];

  ngOnInit(): void {
  this.modifiedNumbers.subscribe((result: any) => {
    console.log(result); // Output: 2, 6, 10, 14, 18
 });

 of(...this.users).pipe(
  map(users => users.name)
 ).subscribe((data) => console.log(data))  
}

}
