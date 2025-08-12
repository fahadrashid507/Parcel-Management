import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, MatSnackBarModule],
  template: `
    <div class="app-container">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #f4f7fa 0%, #e0f2f1 100%);
      box-shadow: 0 0 32px 0 rgba(0,0,0,0.04);
      padding-bottom: 32px;
    }
  `]
})
export class AppComponent {
  title = 'Courier Service Management System';
} 