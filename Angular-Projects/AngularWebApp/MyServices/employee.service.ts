import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from '../Models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor(private _http:HttpClient) { }
 url = "http://localhost:3000/employees";
 
  addEmployee(empData:Employee):Observable<Employee>{
   return this._http.post<Employee>(this.url,empData);
  }
  
  getAllEmployees():Observable<Employee[]>{
    return this._http.get<Employee[]>(this.url);
   }
   
   editEmployee(id:string , emp:Employee):Observable<Employee>{
     return this._http.put<Employee>(`${this.url}/${id}`,emp);
   }

  deleteEmployee(id:string):Observable<string>{
    return this._http.delete<string>(`${this.url}/${id}`);
  }














}
