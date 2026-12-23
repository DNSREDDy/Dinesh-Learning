import { Component, OnInit,OnDestroy } from '@angular/core';
import {TodosService} from'../todos.service';
import {Subscription} from 'rxjs'
@Component({
  selector: 'app-todos-list',
  templateUrl: './todos-list.component.html',
  styleUrls: ['./todos-list.component.css']
})
export class TodosListComponent implements OnInit , OnDestroy{
constructor(private ts:TodosService){}
todos:any;
 private subscrip: Subscription = new Subscription;

 //If you're subscribing to the observable after the data has already been emitted, 
 //you might miss the initial value.
 //When service file sends the data, here, we are not subscribing the data(not receiving).

  ngOnInit(): void {
   this.subscrip = this.ts.todoList.subscribe(
      (data) => {
        console.log(data);
        this.todos = data;
      }
    )
    this.ts.sendTodos();
  }
  ngOnDestroy(){
    this.subscrip.unsubscribe();
  }
}
