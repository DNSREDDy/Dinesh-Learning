import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-parent',
  templateUrl: './ng-parent.component.html',
  styleUrls: ['./ng-parent.component.css'],
})
export class NgParentComponent {
  employee: string = 'Employee Data';
  student: string = 'Student Data';

  employeeData: string[] = ['emp1', 'emp2', 'emp3', 'emp4'];
  studentData: string[] = ['std1', 'std2', 'std3', 'std4'];
}

//ng-content is used to pass the parent component (includes .ts , .HTML) data to child component.
