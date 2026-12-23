import { Component,OnInit,AfterViewInit,AfterViewChecked, ViewChild, AfterContentInit, AfterContentChecked,OnDestroy} from '@angular/core';

@Component({
  selector: 'app-child-comp',
  templateUrl: './child-comp.component.html',
  styleUrls: ['./child-comp.component.css']
})
export class ChildCompComponent implements OnInit,AfterViewInit,AfterViewChecked, AfterContentInit,AfterContentChecked ,OnDestroy {


@ViewChild('h') viewHeader:any; 
num:number = 0;
  ngOnInit(){
//This is called before view initialization.So,The data which is passed from HTML to .ts is undefined.
   console.log(`ngOnInit() called before view has initialized`);
   console.log(this.viewHeader);
  }

  ngAfterViewInit(){
     //This is called when view has initialized. i.e, only once.
     console.log(`ngAfterViewInit() called at the time of view initialization`);
     console.log(this.viewHeader.nativeElement.innerHTML);
  }

  ngAfterViewChecked(){
//called for every change in the data of the component.i.e, when properties are changed even
//they have not displayed in the view. This is called for every change detection.
console.log(`ngAfterViewChecked() called at the initialization and for every change in component data`);
console.log(this.viewHeader.nativeElement.innerHTML);
  }

  Increment(){
    this.num +=1
  }

//Difference between ngAfterContentInit() and ngAfterContentChecked()
ngOnChanges(){
  console.log(`ngOnChanges() called`);
}

ngDoCheck(){
//Called immediately after ngOnChanges() on every change detection run, 
//and immediately after ngOnInit() on the first run.
  console.log(`ngDoCheck() called`);
}

ngAfterContentInit() {
  //Called once after the first ngDoCheck().
  console.log(`content Init called`);
}

ngAfterContentChecked() {
 //Called after ngAfterContentInit() and every subsequent ngDoCheck(). 
  console.log(`Content checked called`);
}
//ngAfterViewInit() ==> Called once after the first ngAfterContentChecked().
//ngAfterViewChecked() ==> Called after the ngAfterViewInit() and 
                      //   every subsequent ngAfterContentChecked().
   ngOnDestroy(): void {
    console.log("ngOnDestry() is executed when exit from the current component");
    //For Eg:
    //(1). To check user has saved the details before leaving component.
    //(2). To Unsubscribe the subscribe methods.
    //(3). 
    }
}


//Initilaly, Once ngOnChanges() called, the following methods called by default.
// (1).  ngOnchnages() --> ngDoCheck() --> ngContentInit() --> ngContentChecked()__
//              --> ngAfterViewInit() --> ngAfterViewChecked().
// (2). ngDoCheck() Called immediately after ngOnChanges() on every change detection run.
//when ngDoCheck() called, Immediately ngAfterContentChecked() , ngAfterViewChecked() will
//    called respectively.
// i.e, ngDoCheck() --> ngAfterContentInit() --> ngAfterContentChecked()

