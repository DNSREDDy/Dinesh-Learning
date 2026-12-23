import { Component, OnInit , TemplateRef , ViewChild } from '@angular/core';

@Component({
  selector: 'app-content-projection-demo',
  templateUrl: './content-projection-demo.component.html',
  styleUrls: ['./content-projection-demo.component.css']
})
export class ContentProjectionDemoComponent {
isVisible:boolean=true;
//Initilally there is no template, it is applied dynamically
thenBlock:TemplateRef<any> | null = null;
@ViewChild('firstBlock' , {static:true}) firstBlock: TemplateRef<any> | null = null;
//@ViewChild() will render the template in UI with name of firstBlock. By default, static is null.
@ViewChild('secondBlock' , {static:true}) secondBlock: TemplateRef<any> | null = null;
constructor(){}
ngOnInit():void{
  this.thenBlock = this.firstBlock;
  //By default, first block will be assigned
}
OnToggleButton(){
  this.thenBlock = (this.thenBlock == this.firstBlock) ? this.secondBlock : this.firstBlock;
}
}
