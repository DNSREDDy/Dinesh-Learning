import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appCustomDirective]'
})
export class CustomDirectiveDirective {

  constructor(e:ElementRef) {
    //Every time object created for a tag which has this custom_directive,
    //These, modifications are done.
     console.log(e);
     e.nativeElement.style.border="2px solid red";
     e.nativeElement.style.background="blue";
     e.nativeElement.set
   }
}
 
//(1). Create a custom Attribute directive by using the command ng g d Custom_Directive_Name
//     Use this custom directive in html element as follows
//(2). <h1 appCustomDirective>This is para</p>
//   Custom_DIrective constructor will be called when using Custom_Directive in tag. Changes applied.
