import { Component, ViewChild } from '@angular/core';
import { ChildComponentComponent } from '../child-component/child-component.component';


@Component({
  selector: 'app-parent-component',
  templateUrl: './parent-component.component.html',
  styleUrls: ['./parent-component.component.css']
})
export class ParentComponentComponent {
  
  parentTitle:string = "Parent Component Property";
  parentUno:number[] = [10,20,30,40,50];
  
  cData:string = "";
  updatecData(cd:any){
    this.cData = cd;
  }

  //(2.3) Child to parent communication
  PVCData:string = "";
  @ViewChild(ChildComponentComponent) viewChildMembers:any;
  test(){
    this.PVCData =  this.viewChildMembers.vCData;
  }
  constructor(){}
} 

                                

                                                           