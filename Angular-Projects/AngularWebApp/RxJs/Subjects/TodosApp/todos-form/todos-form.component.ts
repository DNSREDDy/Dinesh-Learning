import { Component, ViewChild } from '@angular/core';
import {TodosService} from '../todos.service'
@Component({
  selector: 'app-todos-form',
  templateUrl: './todos-form.component.html',
  styleUrls: ['./todos-form.component.css']
})
export class TodosFormComponent {

  @ViewChild('inputVal') val:any;
  constructor(private ts:TodosService){}

  addTodos(todoVal:any){
   this.ts.addTodo(todoVal);
  }
}
