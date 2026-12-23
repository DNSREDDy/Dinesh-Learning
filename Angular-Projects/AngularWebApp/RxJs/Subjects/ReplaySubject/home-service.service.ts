import { Injectable } from '@angular/core';
import {BehaviorSubject,ReplaySubject} from 'rxjs'

@Injectable({
  providedIn: 'root'
})
export class HomeServiceService {

bs = new BehaviorSubject("Behaviour");
rs = new ReplaySubject(2,1000);
//It will display 2 values if we subscribe within 1 sec from the time of values been

//rs = new ReplaySubject(no.Of latest Values to emit, Time);
// Time(in milli seconds) = Replay the values that have emitted before subscribe
//For Eg: 1000(1 sec), It will display the emitted values in last 1 sec before subscribe()

constructor() {
  this.bs.next('Behaviour subject-1');
  this.bs.next('Behaviour subject-2');
 this.rs.next('Replay subject-1');
  //This will be available upto 3sec from the time of emitted
  this.rs.next('Replay subject-2');
  this.rs.next('Replay subject-3');
  this.rs.next('Replay subject-4');
  
//   //Called after 0.5 sec and available upto 2 sec
//   setTimeout(() => {
//     this.rs.next('Replay subject-1');
//   }, 500);

// //Called after 1.5 sec and available upto 2 sec
//   setTimeout(() => {
//     this.rs.next('Replay subject-2');
//   }, 1000);

// //Called after 2.7 sec and available upto 2 sec
//   setTimeout(() => {
//     this.rs.next('Replay subject-3');
//   }, 1200);
 }
getData(){
 return this.rs.asObservable();
}

}
