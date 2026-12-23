import { Component, ViewChild } from '@angular/core';
import { TestService } from '../../../MyServices/test.service';
//(1).Import the test service in the app.module.ts and in the component where you want to use
//    and declare in the providers.
//(2).Inject into the constructor with private. With the help of that instance, u can use the service class members.


@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css']
})
export class HomePageComponent {
constructor(private ts:TestService){
}
@ViewChild('mobile') mob:any;
//Can't access the private instance in the HTML.
 myMobiles = this.ts.MyProducts;
 AddMobile(){
  this.myMobiles.push(this.mob.nativeElement.value);
  this.mob.nativeElement.value = '';
 }
}
