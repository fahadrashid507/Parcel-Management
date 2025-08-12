import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-officer-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule
  ],
  template: `
    <div class="dashboard-container">
      <mat-toolbar color="primary">
        <span>Officer Dashboard</span>
        <span class="spacer"></span>
        <button mat-icon-button [matMenuTriggerFor]="userMenu">
          <mat-icon>account_circle</mat-icon>
        </button>
        <mat-menu #userMenu="matMenu">
          <button mat-menu-item routerLink="/officer/profile">
            <mat-icon>person</mat-icon>
            <span>Profile</span>
          </button>
          <button mat-menu-item (click)="logout()">
            <mat-icon>logout</mat-icon>
            <span>Logout</span>
          </button>
        </mat-menu>
      </mat-toolbar>

      <div class="welcome-section">
        <h2>Welcome, {{ currentUser?.customerName }}!</h2>
        <p>Officer ID: {{ currentUser?.uniqueId || currentUser?.id }}</p>
      </div>

      <div class="menu-grid">
        <mat-card class="menu-card" routerLink="/officer/booking">
          <mat-card-content>
            <mat-icon>add_shopping_cart</mat-icon>
            <h3>Create Booking</h3>
            <p>Create booking on behalf of customer</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/officer/tracking">
          <mat-card-content>
            <mat-icon>track_changes</mat-icon>
            <h3>Tracking</h3>
            <p>Track packages</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/officer/delivery-status">
          <mat-card-content>
            <mat-icon>update</mat-icon>
            <h3>Delivery Status</h3>
            <p>Update delivery status</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/officer/pickup-scheduling">
          <mat-card-content>
            <mat-icon>schedule</mat-icon>
            <h3>Pickup Scheduling</h3>
            <p>Schedule pickups</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/officer/all-bookings">
          <mat-card-content>
            <mat-icon>list</mat-icon>
            <h3>View All Bookings</h3>
            <p>View all bookings</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/officer/cancel-booking">
          <mat-card-content>
            <mat-icon>cancel</mat-icon>
            <h3>Cancel Booking</h3>
            <p>Cancel customer bookings</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/officer/feedback">
          <mat-card-content>
            <mat-icon>feedback</mat-icon>
            <h3>View Feedback</h3>
            <p>View customer feedback</p>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
  .dashboard-container {
    min-height: 100vh;
    background: linear-gradient(135deg, #e0f7fa 0%, #f4f7fa 100%);
    padding-bottom: 40px;
    animation: fadeIn 0.4s ease-in-out both;
  }

  .spacer {
    flex: 1 1 auto;
  }

  /* Welcome Section */
  .welcome-section {
    text-align: center;
    padding: 50px 20px 30px;
    color: var(--primary-color);
  }

  .welcome-section h2 {
    margin: 0 0 10px 0;
    font-size: 2.4rem;
    font-weight: 700;
    background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .welcome-section p {
    margin: 0;
    font-size: 1.15rem;
    color: var(--accent-color);
    opacity: 0.95;
  }

  /* Menu Grid */
  .menu-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 28px;
    padding: 0 24px;
    max-width: 1200px;
    margin: 0 auto;
  }

  /* Menu Cards */
  .menu-card {
    cursor: pointer;
    transition: all 0.3s ease;
    background: linear-gradient(135deg, #ffffff 0%, #f9f9f9 100%);
    border-radius: var(--border-radius);
    box-shadow: var(--card-shadow);
    text-align: center;
    border: 1px solid rgba(0,0,0,0.05);
    overflow: hidden;
    position: relative;
  }

  .menu-card::before {
    content: '';
    display: block;
    height: 5px;
    background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
  }

  .menu-card:hover {
    transform: translateY(-6px) scale(1.02);
    box-shadow: 0 14px 34px rgba(0,0,0,0.15);
    border-color: var(--primary-color);
  }

  .menu-card mat-card-content {
    padding: 36px 22px;
  }

  .menu-card mat-icon {
    font-size: 3rem;
    background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 18px;
    transition: transform 0.3s ease;
  }

  .menu-card:hover mat-icon {
    transform: rotate(8deg) scale(1.1);
  }

  .menu-card h3 {
    margin: 0 0 10px 0;
    color: var(--primary-color);
    font-size: 1.35rem;
    font-weight: 600;
  }

  .menu-card p {
    margin: 0;
    color: var(--text-secondary);
    font-size: 1rem;
    line-height: 1.4;
  }

  /* Responsive */
  @media (max-width: 900px) {
    .menu-grid {
      grid-template-columns: 1fr;
    }
  }

  /* Animation */
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }
`]

})
export class OfficerDashboardComponent implements OnInit {
  currentUser: any = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUserByRole('OFFICER');
    if (!this.currentUser || !this.authService.isOfficerAuthenticated()) {
      this.router.navigate(['/login']);
    }
  }

  logout() {
    this.authService.logoutByRole('OFFICER');
    this.router.navigate(['/login']);
  }
}