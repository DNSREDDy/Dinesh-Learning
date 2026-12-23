import { Injectable } from '@angular/core';
import { Subject,BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataServiceService {

   s1 = new Subject();
   bs1 = new BehaviorSubject("Bahaviour subject message-1");
   //Initially, string has to given in its constructor function or else give null.

  constructor() {
      this.s1.next("Subject message-1");
   // this.bs1.next("Behaviour subject message-2");
   }
   addSubject(){
    this.s1.next("Subject Message2")
   }
}
