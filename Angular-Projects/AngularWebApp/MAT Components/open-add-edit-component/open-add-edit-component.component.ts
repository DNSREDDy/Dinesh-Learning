import { Component , OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup  } from '@angular/forms';
import { Employee } from '../../Models/employee';
import { EmployeeService } from '../../MyServices/employee.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';


@Component({
  selector: 'app-open-add-edit-component',
  templateUrl: './open-add-edit-component.component.html',
  styleUrls: ['./open-add-edit-component.component.css'],
})


export class OpenAddEditComponentComponent implements OnInit {
  empForm:FormGroup;
  constructor
  (  private _fb:FormBuilder ,
     private empService:EmployeeService ,
     //It can be used to close the dialog and to receive notifications when the dialog has been closed.   
     private _dialogref:MatDialogRef<OpenAddEditComponentComponent>,
    //To access the data in your dialog component,you have to use the MAT_DIALOG_DATA injection token:  
     @Inject(MAT_DIALOG_DATA) public empData:Employee
      ){
    this.empForm = this._fb.group<Employee>({
      id:'',
      firstName : '',
      secondName : '',
      email:'',
      dob:'',
      gender:'',
      education:'',
      company:'',
      experience:'',
      annualPackage:'',
    });
    }

    ngOnInit(): void {
      this.empForm.patchValue(this.empData);
      //this.empForm.setValue(this.empData);
    }

    
  education:string[] = [
    'SSC','Intermediate' , 'Graduation' , 'Post Graduation'
  ];

  onFormSubmit(){
    if(this.empForm.valid)
    {
      if (this.empData) {
      this.empService.editEmployee(this.empData.id,this.empForm.value).subscribe({ 
        next:(val) => {
        alert("Employee Details Updated Successfully");
        this.empForm.reset();
        this._dialogref.close(true);
      }
      });
     } 
     else 
     {
        this.empService.addEmployee(this.empForm.value).subscribe({
          next:(empDetails:any) => {
            alert("Created Successfully");
               this.empForm.reset();
                this._dialogref.close(true);
          }
        })
        console.log(this.empForm.value);
      }
    }
  }
}
