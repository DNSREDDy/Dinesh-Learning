import { AsyncPipe, JsonPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Observable } from 'rxjs';
import { Student } from '../../../Models/student';
import { MobilesCrudService } from '../../../MyServices/mobiles-crud.service';


@Component({
  selector: 'app-mobiles',
  templateUrl: './mobiles.component.html',
  styleUrls: ['./mobiles.component.css']
})

export class MobilesComponent implements OnInit {
constructor(private ms:MobilesCrudService){}
   allStudents!:Observable<Student[]>;
   Student1:{StudentId:number , StudentName:string , StudentCourse:string , StudentCity:string} = {
    StudentId:0 , StudentName:"" , StudentCourse:"" , StudentCity:""
  } ; 

   formHeader:string = "Add Mobile";
   showForm = false;
   message :any = null;
   //studentForm : any;
   
  
  ngOnInit() {
   this.loadAllStudents();
  }
  
  
  loadAllStudents(){   
    this.allStudents =  this.ms.getAllStudents();
  }

  openForm(data : Student | null = null) {
    this.showForm = true;
    console.log(data); 
    if(data)
    { 
    this.formHeader = "Edit Student"; 
     // stdDetails.form.patchValue(data)
    this.Student1.StudentId = data.StudentId;
    this.Student1.StudentName = data.StudentName;  
    this.Student1.StudentCourse = data.StudentCourse.trim();
    this.Student1.StudentCity = data.StudentCity.trim();
    }       
    else  
    {   
     this.Student1.StudentId = 0 ; 
     this.formHeader = "Add Student" ; 
    }
  }
  
closeForm(){
    this.showForm = false;
    this.clearForm();
   }

clearForm(){
  this.Student1.StudentId = 0;
  this.Student1.StudentName = "";
  this.Student1.StudentCourse = "";
  this.Student1.StudentCity = "";
}

SaveStudent():void{
  //console.log(std);
  this.showForm = false;
  if(this.Student1.StudentId != 0)
  { 
    this.ms.EditStudent(this.Student1).subscribe(() => this.loadAllStudents());
    this.message = "Student details updated successfully";
   this.clearForm();
  }
  else 
  {
     this.ms.createStudent(this.Student1).subscribe(() => this.loadAllStudents());
     this.message = "Student details added successfully";
     this.clearForm();
  }
}


  deleteProduct(stdId:number){
    if (confirm("Are you sure you want to delete this ?")) {  
   this.ms.deleteStudentById(stdId).subscribe(
    () => {
      this.loadAllStudents(),
      this.message = "Student details deleted successfully";
    }
   )
   }
  }
  

  ErrorInfo(sName:any,sCourse:any,sCity:any){
    console.log(sName.errors);
    console.log(sCourse.errors);
    console.log(sCity);
  }
}

                    
