import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <div style="padding: 20px; font-family: sans-serif;">
      <h2>Login Page</h2>
      <p>Tip: Use <b>admin</b> as username for Admin access, or anything else for User access.</p>
      <div style="margin-bottom: 10px;">
        <input type="text" [(ngModel)]="username" placeholder="Username">
        <input type="password" [(ngModel)]="password" placeholder="Password">
        <button (click)="doLogin()">Login</button>
      </div>
      <p *ngIf="error" style="color: red;">{{ error }}</p>
    </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  doLogin() {
    if (!this.username || !this.password) {
      this.error = 'Please enter both username and password';
      return;
    }

    this.authService.login(this.username, this.password).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.error = 'Login failed. Please try again.';
      }
    });
  }
}
