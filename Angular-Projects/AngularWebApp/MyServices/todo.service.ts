import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  constructor() { }
taskId = 3;
taskName:any = "";
  TodoList = [
    { "id":1 , "task":"task1"},
    { "id":2 , "task":"task2"},
  ] 
  addTodoList(taskName:string){
    this.TodoList.push({"id": this.taskId++ ,"task":taskName});
  }
  removeTodoList(index:number){
    this.TodoList.splice(index ,1);
  }
}

