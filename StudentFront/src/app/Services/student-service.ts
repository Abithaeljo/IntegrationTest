import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
   private api = 'https://localhost:7232/api/student';
  constructor(private http: HttpClient) {}
    getStudents(): Observable<any[]> {
    return this.http.get<any[]>(this.api);
  }
addStudent(data: any): Observable<any> {
    return this.http.post(`${this.api}`, data);
  }
  

  updateStudent(id: string, data: any): Observable<any> {
    return this.http.patch(`${this.api}/${id}`, data);
  }

  deleteStudent(id: string): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }
}
// This is a StudentService class in Angular that provides methods to interact with a backend API for managing students. It includes methods to get all students, add a new student, update an existing student, and delete a student. Each method makes an HTTP request to the corresponding API endpoint and returns an Observable that can be subscribed to by components that use this service.

