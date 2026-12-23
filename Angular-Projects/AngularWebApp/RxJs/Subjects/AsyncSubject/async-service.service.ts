import { Injectable } from '@angular/core';
import {AsyncSubject} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AsyncServiceService {

  as = new AsyncSubject();
  constructor() { 
    this.as.next('Async Message-1');
    this.as.next('Async Message-2');
  }
}
