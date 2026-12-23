import { Component, OnInit } from '@angular/core';
import { GymAppService } from '../../../MyServices/gym-app.service';
import { ActivatedRoute, Router } from '@angular/router';
import { GymAppUser } from '../../../Models/gym-app';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css']
})

export class UserDetailsComponent implements OnInit{

  viewId!:string;
  users!:GymAppUser;

  constructor(private _gymService:GymAppService ,
    private activatedRoute:ActivatedRoute,
    private router:Router){
  }
  
  ngOnInit(): void {
    this.activatedRoute.params.subscribe({
      next : (value) =>{
          this.viewId = value['id'];
          this.getRegisteredUser(this.viewId);
      },
    })
  }

getRegisteredUser(id:string){
  this._gymService.getRegisteredUserData(id).subscribe(
    (userData:any) => {
      this.users=userData;
    }
  )
}

}