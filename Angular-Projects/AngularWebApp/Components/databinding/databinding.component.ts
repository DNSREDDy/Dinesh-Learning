import { Component } from '@angular/core';

@Component({
  selector: 'app-databinding',
  templateUrl: './databinding.component.html',
  styleUrls: ['./databinding.component.css']
})
export class DatabindingComponent {

  product:{name:string , price:number , stock:boolean , city:string};
  newProduct:{price:number , stock:boolean};
  constructor(){
   this.product = {name:"" , price : 0 , stock:true , city : ""};
   this.newProduct = {price:0 , stock:true};
  }

  onUpdatePriceStock(productprice:string){
    this.newProduct = this.product;
    alert(productprice);
  }
}
