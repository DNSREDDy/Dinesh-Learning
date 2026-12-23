import { Component , OnInit} from '@angular/core';
import {DataServiceService} from'../data-service.service';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit{
//both Subject and BehaviorSubject allow you to receive the most recent value when you subscribe,
// but BehaviorSubject has the added benefit of immediately replaying the latest value 
//to new subscribers.where in subjects(), doesn't give the past data to new subscribers. 

  sub1:any;
  behSub1:any;
  constructor(private ds:DataServiceService){};

  ngOnInit(): void {
  //  A regular Subject does not keep track of past emitted values. When you subscribe to a Subject,
   // you only receive values emitted after the subscription.
     this.ds.s1.subscribe(
    (data) =>{ console.log(data); 
     this.sub1  = data         
  });
   // when you subscribe to a BehaviorSubject, 
  // you get the latest value even if you subscribe after the value has been emitted.
    this.ds.bs1.subscribe(
      (data) => {console.log(data);
      this.behSub1 = data
      })
  }
    getSubject(){
      //Now, we are getting the data after subscribing
     // this.sub1.next('Subject message-2');
    this.ds.s1.next('Subject message-2');
  //   this.ds.s1.next('Subject message-3');
    //  this.ds.addSubject();
  }
}
