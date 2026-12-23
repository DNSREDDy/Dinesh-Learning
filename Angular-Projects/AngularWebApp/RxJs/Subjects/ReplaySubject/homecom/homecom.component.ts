import { Component, OnInit } from '@angular/core';
import {HomeServiceService} from '../home-service.service';
import {BehaviorSubject,Observable,ReplaySubject, map} from 'rxjs';

@Component({
  selector: 'app-homecom',
  templateUrl: './homecom.component.html',
  styleUrls: ['./homecom.component.css']
})
export class HomecomComponent implements OnInit {
  bsdata:any;
 rsdata!: Observable<string[]>;

constructor(private hs:HomeServiceService){}
  ngOnInit(): void {
    this.hs.bs.subscribe(
      (data) => {
      console.log(data);
      this.bsdata = data;
      });

   //setTimeout(() => {
    // this.rsdata = this.hs.rs.pipe(map
    //   ((data: any) => [...data])
    //   );
      this.hs.rs.subscribe(
        (data:any) => {
        console.log(data);
        this.rsdata = data
        });
   //}, 500);
   //This is called after 1sec from the time of component executed.
   //But, buffer data is cleared for 1 second. So, Here, we are subscribing after 1 sec.
   // so,data not available.
  }
}
