import { Component } from '@angular/core';
import { UserModel } from './User';

@Component({
  selector: 'app-ng-formsdemo',
  templateUrl: './ng-formsdemo.component.html',
  styleUrls: ['./ng-formsdemo.component.css']
})

export class NgFormsdemoComponent {
  cities:string[] = ["Hyderabad" , "Kurnool" , "Kakinada" , "Kadapa"];
  userDetails = new UserModel("Dinesh","7dns1999@gmail.com","8106213551","Male",true,"Kurnool");
  saveUserDetails(userModel:UserModel){   
     console.log(`${userModel.userName} , ${userModel.email} , ${userModel.contactNumber} , ${userModel.gender} , ${userModel.city}`);
  }
  saveUser()
  {
    console.log(`${this.userDetails.userName} , ${this.userDetails.email} , ${this.userDetails.contactNumber} , ${this.userDetails.gender} ,${this.userDetails.terms} ${this.userDetails.city}`);
  }
}

