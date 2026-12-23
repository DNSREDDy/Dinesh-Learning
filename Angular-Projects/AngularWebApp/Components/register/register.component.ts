import { Component } from '@angular/core';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
title:string = "Student Application"
student:{sno:number , sName:string , semail:string};
constructor(){
  this.student = {sno:150 , sName:"Dinesh" , semail:"7dns1999@gmail.com"}
}

getStudentDetails():string{
  return `sNo : ${this.student.sno} , sName : ${this.student.sName} , sCourse:${this.student.semail}`;
}
}

