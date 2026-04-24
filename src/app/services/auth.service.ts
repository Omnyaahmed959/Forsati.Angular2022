import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environment.apiUrl + '/auth';

  constructor(private http: HttpClient) {}

  // تسجيل حساب عادي
  signUp(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/signup`, data);
  }

  // تسجيل دخول عادي
  signIn(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/signin`, data);
  }

  // حفظ التوكن في localStorage
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // تسجيل الدخول أو إنشاء حساب باستخدام Google
  googleSignUp(idToken: string): Observable<any> {
    // يرسل token للسيرفر للتحقق وإنشاء حساب أو تسجيل دخول
    return this.http.post(`${this.apiUrl}/google-signup`, { token: idToken });
  }
}
