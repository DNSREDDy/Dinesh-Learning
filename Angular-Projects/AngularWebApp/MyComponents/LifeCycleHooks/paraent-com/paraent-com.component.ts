import { Component, DoCheck } from '@angular/core';

@Component({
  selector: 'app-paraent-com',
  templateUrl: './paraent-com.component.html',
  styleUrls: ['./paraent-com.component.css']
})
export class ParaentComComponent implements DoCheck {

  wish:string="Happy";
  mobile:string="";
  pMobiles:string[] = ["Honor" ,"Redmi", "Samsung" ];
  ngDoCheck() {
    console.log(`ngDoChack() called in parent ${this.pMobiles}`);
  }

  addMobile(){
   this.pMobiles.push(this.mobile);
    this.mobile = "";
  }
 
}
