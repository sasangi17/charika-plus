import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  rememberMe = false;
  showPassword = false;
  message = '';

  onSubmit(): void {
    if (!this.email || !this.password) {
      this.message = 'Please enter your email and password.';
      return;
    }

    // Temporary login behaviour.
    // We will connect the backend authentication API later.
    this.message = 'Login form submitted successfully.';
    console.log({
      email: this.email,
      password: this.password,
      rememberMe: this.rememberMe
    });
  }
}
