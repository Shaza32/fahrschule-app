import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMsg: string = ''; // لازم نضيفه علشان <p *ngIf>

  constructor(private authService: AuthService, private router: Router) { }

  onLogin() {
    this.authService.login(this.email, this.password)
      .then((userCredential) => {
        console.log('Login erfolgreich:', userCredential.user);

        // ✅ تخزين معلومات المستخدم بعد تسجيل الدخول
        localStorage.setItem('user', JSON.stringify(userCredential.user));

        this.router.navigate(['/home']);
      })
      .catch((error) => {
        console.error('Login fehlgeschlagen:', error.message);
        this.errorMsg = 'Falsche E-Mail oder Passwort.';
      });
  }
}