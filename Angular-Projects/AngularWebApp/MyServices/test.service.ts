import { Injectable } from '@angular/core';

@Injectable({
  //Service is created in the root level.If it is here modified, everywhere it will modified.
  providedIn: 'root'
})
export class TestService {

  constructor() { }
   MyProducts = [
    {"id":1 , "Product":"Honor" , "Cost":12000 , 'category':'Mobile'},
    {"id":2 , "Product":"Samsung" , "Cost":15000 , 'category':'Mobile'},
    {"id":3 , "Product":"Vivo" , "Cost":20000 , 'category':'Mobile'},
    {"id":4 , "Product":"One-Plus" , "Cost":40000 , 'category':'Mobile'},
    {"id":5 , "Product":"I-Phone" , "Cost":60000 , 'category':'Mobile'},
    {"id":6 , "Product":"LED TV" , "Cost":25000 , 'category':'Electronics'},
    {"id":7 , "Product":"computer" , "Cost":55000 , 'category':'Electronics'},
    {"id":8 , "Product":"Laptap" , "Cost":39999 , 'category':'Electronics'},
    {"id":9 , "Product":"Tab" , "Cost":29999 , 'category':'Electronics'},
    {"id":10 , "Product":"Heater" , "Cost":299 , 'category':'Electronics'},
    ];
}
