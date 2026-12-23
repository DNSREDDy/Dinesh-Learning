import { Component, ViewChild, OnInit } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { GymAppService } from '../../../MyServices/gym-app.service';
import { GymAppUser } from '../../../Models/gym-app';
import { MatSort } from '@angular/material/sort';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-registrationlist',
  templateUrl: './registrationlist.component.html',
  styleUrls: ['./registrationlist.component.css'],
})
export class RegistrationlistComponent implements OnInit {
  displayedColumns: string[] = [
    'id',
    'firstName',
    'lastName',
    'email',
    'mobile',
    'bmiResult',
    'gender',
    'trainerReq',
    'packages',
    'enquiryDate',
    'actions',
  ];

  dataSource!: MatTableDataSource<GymAppUser>;
  users!: GymAppUser[];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  constructor(private _gymService: GymAppService, private router: Router) {}

  ngOnInit(): void {
    this.getAllUsers();
  }

  getAllUsers() {
    this._gymService.getRegisteredUsers().subscribe({
      next: (userData) => {
        this.users = userData;
        this.dataSource = new MatTableDataSource(this.users);
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
        console.log(this.users);
      },
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  editRegisteredUser(id: string) {
    this.router.navigate(['update', id]);
  }

  // getRegisteredUser(id:string){
  //   this.router.navigate(['details' , id]);
  // }

  deleteRegisteredUser(id: string) {
    this._gymService.deleteRegisteredUser(id).subscribe((result) => {
      alert('user details deleted');
      this.getAllUsers();
    });
  }
}
