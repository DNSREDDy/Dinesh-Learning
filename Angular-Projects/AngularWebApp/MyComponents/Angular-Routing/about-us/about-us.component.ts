import { Component } from '@angular/core';
import { TestService } from '../../../MyServices/test.service';
TestService
@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.css']
})
export class AboutUsComponent {
  constructor(private ts:TestService){
  }
   myMobiles = this.ts.MyProducts;
  
}
