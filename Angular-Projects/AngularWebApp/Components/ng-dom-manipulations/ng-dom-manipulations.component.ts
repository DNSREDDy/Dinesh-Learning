import {
  Component,
  ViewChild,
  AfterViewInit,
  ViewChildren,
  QueryList,
  ElementRef,
} from '@angular/core';

@Component({
  selector: 'app-ng-dom-manipulations',
  templateUrl: './ng-dom-manipulations.component.html',
  styleUrls: ['./ng-dom-manipulations.component.css'],
})
export class NgDomManipulationsComponent {
  //(1). @ViewChild() decorator is used to access the other component properties by importing in the component.
  //@ViewChild(ComponentName) com:any; With com variable can access other component properties.
  //(2). Used to get the HTML element which is having the template reference variable. HTML-->
  @ViewChild('input') ngPara: any; // can take 1-DOM element only
  //@ViewChildren() takes the all DOM elements which having this template reference variable.
  @ViewChildren('input') ngParas: any; //It can take more than 1-DOM elements.
  //let ngPara = document.getElementById("ngDOM")

  test() {
    console.log(this.ngPara);

    //This gets the 1-form control input value which is having #input Template refernece variable and
    // decorated with @ViewChild() decorator.
    console.log(this.ngPara.nativeElement.value);
    //This gets the 1st form control input value which """""""""""""""""""""""""""""""""""""""""".
    console.log(this.ngParas._results[1].nativeElement.value);
    //This gets the list of form control inputs Which are having #input template reference variable and
    //  decorated with @ViewChildren() decorator.
    for (let ele of this.ngParas) {
      console.log(ele.nativeElement.value);
    }
  }

  // ngAfterViewInit() will called automatically after @viewchild() loaded.
  ngAfterViewInit() {
    //This prints the value everytime for every key.
    this.ngPara.nativeElement.onkeyup = () => {
      console.log(this.ngPara.nativeElement.value);
    };
  }
}

// ngDemo(){
//  console.log(this.ngPara);
//  this.ngPara.nativeElement.style.color = "red";
//}
