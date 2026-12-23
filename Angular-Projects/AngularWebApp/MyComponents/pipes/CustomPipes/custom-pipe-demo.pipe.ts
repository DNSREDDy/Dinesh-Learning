import { LowerCasePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  //pipe name
  name: 'customPipeDemo'
})
export class CustomPipeDemoPipe implements PipeTransform {

// transform() is executed when pipe is called
//value: is the name of the pipe, If no. of parameters is unknown specify rest parameter [...args: unknown[]]
//If no. of params is known, specify params with datatype

// {{stdDetails | customPipeDemo : wish}}
//Here, stdDetails is passed as 1st param , wish is passed as 2nd param.

  transform(studentInfo: any, wishes:string): any {
     if(studentInfo.gender == 'male')
     {
      return `Hello Mr.${studentInfo.sName} , ${wishes};`;
     }
     else if(studentInfo.gender == "female")
     {
      return `Hello Miss.${studentInfo.sName} , ${wishes};`;
     }
  }
}
