import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-admin',
  template: `
    <div style="padding: 20px; font-family: sans-serif; border: 2px solid red;">
      <h2 style="color: red;">Admin Panel</h2>
      <p><b>SENSITIVE AREA:</b> Only users with the <b>ADMIN</b> role can see this page.</p>
      <button (click)="goBack()">Back to Dashboard</button>
    </div>
  `
})
export class AdminComponent {
  constructor(private authService: AuthService, private router: Router) {}

  goBack() {
    this.router.navigate(['/dashboard']);
  }
}
