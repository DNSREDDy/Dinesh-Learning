import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../../MyServices/todo.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {

todos:any;
constructor(private tds:TodoService){};

ngOnInit():void{
this.todos = this.tds.TodoList;
}

removeTodo(index:number){
  this.tds.removeTodoList(index);
}

}

