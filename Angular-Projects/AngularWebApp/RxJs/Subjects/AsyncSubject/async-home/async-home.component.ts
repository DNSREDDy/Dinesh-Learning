import { Component } from '@angular/core';
import { AsyncServiceService } from '../async-service.service';

@Component({
  selector: 'app-async-home',
  templateUrl: './async-home.component.html',
  styleUrls: ['./async-home.component.css']
})
export class AsyncHomeComponent {
  asdata:any;
  //An AsyncSubject is another type of subject in RxJS that is used to emit only the last value
  // from a data stream, and only when the stream is completed. 

 constructor(private asySer:AsyncServiceService){};

  ngOnInit(): void {
     this.asySer.as.subscribe({
     next: (data) =>  {console.log(data);
                      this.asdata = data;
                    },
       //error(err) {console.log(err) },       
       complete:() => console.log('Completed')     
     });
  }
  //Even though subscribed, The value will emit only when complete the subject.
  //Then, only it reaches to the subscribers.
  getAsyncData(){
    this.asySer.as.complete();
  }
}
