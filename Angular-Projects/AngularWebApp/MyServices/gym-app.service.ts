import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GymAppUser } from '../Models/gym-app';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GymAppService {
  constructor(private http: HttpClient) {}
  url: string = 'http://localhost:3000/gymEnquiry';

  // postRegistration(userData: GymAppUser): Observable<GymAppUser> {
  //   return this.http.post<GymAppUser>(this.url, userData);
  // }

  getRegisteredUsers(): Observable<GymAppUser[]> {
    return this.http.get<GymAppUser[]>(this.url);
  }

  postRegistration(user: GymAppUser): Observable<GymAppUser> {
    return this.http.post<GymAppUser>(this.url, user);
  }

  updateRegisterUser(id: string, userData: GymAppUser):Observable<any> {
    return this.http.put(`${this.url}/${id}`, userData);
  }

  deleteRegisteredUser(id: string): Observable<string> {
    return this.http.delete<string>(`${this.url}/${id}`);
  }

  getRegisteredUserData(id: string) {
    return this.http.get(`${this.url}/${id}`);
  }      
}


