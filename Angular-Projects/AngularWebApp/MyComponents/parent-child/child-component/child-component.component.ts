import {
  Component,
  EventEmitter,
  Output,
  Input,
  ViewChild,
} from '@angular/core';
import { ParentComponentComponent } from '../parent-component/parent-component.component';

@Component({
  selector: 'app-child-component',
  templateUrl: './child-component.component.html',
  styleUrls: ['./child-component.component.css'],
})

export class ChildComponentComponent {
  
  //(1)IN PARENT TO CHILD COMPONENT COMMUNICATION,
  // We are accessing the parent class properties on child component.
  //For this, have to follow 2 steps.
  //(1.1) First make the properties which are used to store the parent component properties prefix with
  // @Input() and import Input decorator from @angualr/core
  //(1.2) In parent component, Bind the parent properties to child properties.
  // <Child-Component [Child_Property] = Parent_Property></Child-Property>
  @Input() childTitle: string = '';
  @Input() userNo: number[] = [];

  //(2) IN CHILD TO PARENT COMPONENT COMMUNICATION,
  //(2.1) USING @Output decorator
  //(2.1.1) Import Output, EventEmitter decoratives and create an object for EventEmitter which is prefixed with @output()decorator.
  //(2.1.2) Pass the data with emit().[this.customEvent.emit(this.eventMessage);]. By calling this method, Emits the data.
  //(2.1.3) This data used as $event in parent, pass this $event to a parent variable in the selector.
  // <app-child-component (customEvent) = "cData = $event"></app-child-component>
  ///<app-child-component (customEvent) = "updatecData($event)"></app-child-component>

  @Output() customEvent = new EventEmitter();
  eventMessage: string = 'Pass Data from child to parent';
  passToParent() {
    this.customEvent.emit(this.eventMessage);
  }
  updateMessage(e: any) {
    this.eventMessage = e.target.value;
  }

  //(2.2) Using template reference variable, can access the child properties , functions ..etc in parent by
  // a template reference variable in app-selector, with the help of this variable can access the properties.
  //Eg:     
  
  

  dataTRF: string = 'Template reference variable';
  TRFFunction() {
    return 'function() with template reference variable';
  }

  //(2.3) CHILD TO PARENT COMMUNICATION USING @viewchild
  //(2.3.1) Import the viewchild decorative and import the child class in the parent class.
  //(2.3.2) Declare viewchild decorative with child class in parent component, with the help of this can
  //             access the child class members in parent component.

  constructor() {}

  vCData: string = 'Child to parent communication using @viewchild Decorative';
  parentData: any = '';
  // @ViewChild(ParentComponentComponent) parentMembers:any={};
  // check(){
  // this.parentData = this.parentMembers.parentTitle;
  // console.log(this.parentData);
  // }
}
