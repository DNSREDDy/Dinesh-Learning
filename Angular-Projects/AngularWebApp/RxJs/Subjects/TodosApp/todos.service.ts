import { Injectable } from '@angular/core';
import {Subject} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodosService {
//Subject() is extension to observable and is provided by RxJs.
//Subject() is used for implementing communication between components or managing state within your application.
//Subjects used to distribute data among different components and to synchronize data.
//i.e, once changed, reflect the same on all components.
  constructor() {
     this.sendTodos();
    }

  todos:string[]=['Task1' , 'Task2' , 'Task3'];
  todoList = new Subject<string[]>();
//Here, todoList holds a subject for sending and receiving data.
  sendTodos(){
    this.todoList.next(this.todos);
  }

  addTodo(todoItem:any){
    this.todos.push(todoItem);
    this.sendTodos();
  }
}

//For Observable, we need to create an object everytime for observable to pass the data.
//EG : let myObs = new observable(function(ob){
//               ob.next(1); ob.next(2) ; ob.error("error")
// })

//For Subject, We can create an object only once, can pass the data anywhere and anytime.
//EG : let s = new Subject();
//         s.next(1); s.next(3);