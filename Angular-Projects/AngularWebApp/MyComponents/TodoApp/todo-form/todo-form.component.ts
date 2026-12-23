import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../../MyServices/todo.service';
import { TodoAppComponent } from '../todo-app/todo-app.component';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.css']
})
export class TodoFormComponent {
constructor(private tds:TodoService){}
  todoInput = "";
 
  addTodo(){
    this.tds.addTodoList(this.todoInput);
    this.todoInput="";
  }
  resetTodo(){
    this.todoInput = "";
  }
}
