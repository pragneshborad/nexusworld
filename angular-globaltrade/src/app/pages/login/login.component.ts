import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  loginForm: FormGroup;
  loginError: string | null = null;

  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    this.loginForm = new FormGroup({
      email: new FormControl('client@globaltrade.com', [Validators.required, Validators.email]),
      password: new FormControl('password123', [Validators.required])
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value.email, this.loginForm.value.password)
        .subscribe({
          next: (success) => {
            if (success) {
              this.router.navigate(['/portal']);
            } else {
              this.loginError = 'Invalid email or password.';
            }
          },
          error: () => {
            this.loginError = 'An error occurred during login.';
          }
        });
    }
  }
}
