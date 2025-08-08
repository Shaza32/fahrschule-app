import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
  imports: [CommonModule, FormsModule, RouterModule]
})
export class RegisterComponent {
  email: string = '';
  password: string = '';
  errorMsg: string = '';

  constructor(private authService: AuthService, private router: Router) { }

  onRegister() {
    this.authService.register(this.email, this.password)
      .then((userCredential) => {
        console.log('Registrierung erfolgreich:', userCredential.user);
        this.router.navigate(['/lernen']);
      })
      .catch((error) => {
        console.error('Registrierung fehlgeschlagen:', error.message);
        this.errorMsg = 'Fehler bei der Registrierung: ' + error.message;
      });
  }
}
