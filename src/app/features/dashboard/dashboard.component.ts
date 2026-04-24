import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  template: `
    <div style="padding: 20px; font-family: sans-serif;">
      <h2>User Dashboard</h2>
      <p>Welcome to the protected area!</p>
      <div *ngIf="user$ | async as user">
        <p>Logged in as: <b>{{ user.username }}</b> (Role: {{ user.role }})</p>
      </div>
      <hr>
      <button (click)="goToAdmin()">Go to Admin Panel</button>
      <button (click)="logout()" style="margin-left: 10px;">Logout</button>
    </div>
  `
})
export class DashboardComponent {
  user$ = this.authService.currentUser$;

  constructor(private authService: AuthService, private router: Router) {}

  goToAdmin() {
    this.router.navigate(['/admin']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
