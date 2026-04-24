import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { AuthService } from '../../services/auth.service';
import { RouterModule, Router } from '@angular/router';


@Component({
  selector: 'sign-in',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule,TranslateModule ],
  templateUrl: './sign-in.html',
  styleUrls: ['./sign-in.css']
})
export class SignInComponent {

  email: string = '';
  password: string = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    const body = {
      email: this.email,
      password: this.password
    };

    this.auth.signIn(body).subscribe({
      next: (res: any) => {
        this.auth.saveToken(res.token);
        alert('Logged in successfully!');
        this.router.navigate(['/home']);
      },
      error: () => {
        alert('Invalid email or password');
      }
    });
  }
}
