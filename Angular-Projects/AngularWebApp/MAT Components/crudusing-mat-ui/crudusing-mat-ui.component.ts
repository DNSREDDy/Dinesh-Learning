import { Component,OnInit,ViewChild } from '@angular/core';
import { MatDialog , MatDialogRef} from '@angular/material/dialog';
import { OpenAddEditComponentComponent } from '../open-add-edit-component/open-add-edit-component.component';
import { EmployeeService } from '../../MyServices/employee.service';
import { Employee } from '../../Models/employee';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
MatSort
OpenAddEditComponentComponent

@Component({
  selector: 'app-crudusing-mat-ui',
  templateUrl: './crudusing-mat-ui.component.html',
  styleUrls: ['./crudusing-mat-ui.component.css']
})
export class CRUDUsingMatUIComponent implements OnInit {
   displayedColumns:string[] = [
    'id','firstName','secondName','email','dob','gender',
    'education','company','experience','annualPackage', 'actions'];
  dataSource!: MatTableDataSource<Employee>;
  // displayedColumns: {firstName:string , secondName:string , email:string , dob:string , gender:string , education:string , company:string , experience:string , annualPackage:string}:{
  //   firstName : '',
  //   secondName : '',
  //   email:'',
  //   dob:'',
  //   gender:'',
  //   education:'',
  //   company:'',
  //   experience:'',
  //   annualPackage:'',
  // };
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
constructor(private _dialog:MatDialog , private empService:EmployeeService){
 // this.displayedColumns = {'' ,'',''}
};


  ngOnInit(): void {
  this.getEmployeesList();
}

openAddEditEmpForm(){
//(1).MatDialog is responsible for opening and managing the dialog box,
//(2).MatDialogRef provides a reference to the opened dialog,
//    allowing you to interact with it and access its properties and methods.
 //   allows you to interact with the dialog, such as subscribing to the afterClosed event to receive data
 //   when the dialog is closed or calling the close() method to manually close the dialog.
 const dialogref = this._dialog.open(OpenAddEditComponentComponent);
  dialogref.afterClosed().subscribe({
    next : (val:any) => {
        if(val)
        {
          this.getEmployeesList();
        }
    }
  });
}

//Here, we are opening a dialog box and sending data when click on edit icon.
editEmpForm(emp:Employee){
const dialogref =  this._dialog.open(OpenAddEditComponentComponent,{data:emp});
dialogref.afterClosed().subscribe(
  (value) =>
  {   
    if(value){
    this.getEmployeesList();  
  }}
);
}

getEmployeesList(){
  this.empService.getAllEmployees().subscribe({
   next: (result:Employee[]) =>{ 
    this.dataSource = new MatTableDataSource(result);
    this.dataSource.sort = this.sort; 
    this.dataSource.paginator = this.paginator;
    },
    error:(err:any) => console.log(err)
  })
}

applyFilter(event: Event) {
  const filterValue = (event.target as HTMLInputElement).value;
  this.dataSource.filter = filterValue.trim().toLowerCase();
  if (this.dataSource.paginator) {
    this.dataSource.paginator.firstPage();
  }
}

deleteEmployee(id:string){
  this.empService.deleteEmployee(id).subscribe({
    next:(id:string) =>{
      alert("Employee deleted successfully");
      this.getEmployeesList();
    },
    error(err) {
      console.log(err); 
    },
  });
}
}

