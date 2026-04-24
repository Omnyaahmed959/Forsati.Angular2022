import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  private getHeaders(includeAuth: boolean = true) {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    if (includeAuth) {
      const token = localStorage.getItem('token');
      if (token) {
        headers = headers.set('Authorization', `Bearer ${token}`);
      }
    }
    return { headers };
  }

  get<T>(endpoint: string, auth = true) {
    return this.http.get<T>(`${this.apiUrl}/${endpoint}`, this.getHeaders(auth));
  }

  post<T>(endpoint: string, body: any, auth = true) {
    return this.http.post<T>(`${this.apiUrl}/${endpoint}`, body, this.getHeaders(auth));
  }

  delete<T>(endpoint: string, auth = true) {
    return this.http.delete<T>(`${this.apiUrl}/${endpoint}`, this.getHeaders(auth));
  }
}