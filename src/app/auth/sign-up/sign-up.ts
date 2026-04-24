import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { TranslateModule } from '@ngx-translate/core';



declare const gapi: any;

@Component({
  selector: 'signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule,  TranslateModule],
  templateUrl: './sign-up.html',
  styleUrls: ['./sign-up.css']
})
export class SignupComponent implements OnInit {

  name: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';

  private auth2: any;

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit() {
    this.initGoogleAuth();
  }

  // تهيئة Google OAuth
  initGoogleAuth() {
    gapi.load('auth2', () => {
      this.auth2 = gapi.auth2.init({
        client_id: 'YOUR_GOOGLE_CLIENT_ID_HERE', // حطي Client ID من Google
        scope: 'profile email'
      });
    });
  }

  // التسجيل العادي
  onSubmit() {
    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    const body = {
      email: this.email,
      password: this.password,
      name: this.name
    };

    this.auth.signUp(body).subscribe({
      next: () => {
        alert('Account created successfully!');
        this.router.navigate(['/sign-in']); // يروح لصفحة تسجيل الدخول بعد إنشاء الحساب
      },
      error: () => {
        alert('An error occurred during sign up');
      }
    });
  }

  // تسجيل الدخول أو التسجيل عن طريق Google
  signInWithGoogle() {
    if (!this.auth2) {
      alert('Google API not initialized yet');
      return;
    }

    this.auth2.signIn().then((googleUser: any) => {
      const idToken = googleUser.getAuthResponse().id_token;

      // إرسال التوكن للسيرفر
      this.auth.googleSignUp(idToken).subscribe({
        next: () => {
          // بعد النجاح، يروح مباشرة للصفحة الرئيسية
          this.router.navigate(['/home']); // أو /dashboard حسب التطبيق
        },
        error: (err: any) => {
          alert('حدث خطأ أثناء تسجيل الدخول بـ Google');
          console.error(err);
        }
      });
    });
  }
}
