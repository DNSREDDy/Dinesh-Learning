import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Student } from '../Models/student';
@Injectable({
  providedIn: 'root',
})
export class MobilesCrudService {
  constructor(private http: HttpClient) {}
  url = 'https://localhost:44335/api/student';

  getAllStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.url);
  }

  createStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(this.url, student);
  }

  EditStudent(student: Student): Observable<Student> {
    return this.http.put<Student>(this.url, student);
  }

  deleteStudentById(stdId: number): Observable<number> {
    return this.http.delete<number>(this.url + '?stdId=' + stdId);
  }
}
