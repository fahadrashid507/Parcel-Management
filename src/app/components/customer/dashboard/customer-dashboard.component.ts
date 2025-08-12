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
  selector: 'app-customer-dashboard',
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
        <span>Customer Dashboard</span>
        <span class="spacer"></span>
        <button mat-icon-button [matMenuTriggerFor]="userMenu">
          <mat-icon>account_circle</mat-icon>
        </button>
        <mat-menu #userMenu="matMenu">
          <button mat-menu-item routerLink="/customer/profile">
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
        <p>Customer ID: {{ currentUser?.uniqueId || currentUser?.id }}</p>
      </div>

      <div class="menu-grid">
        <mat-card class="menu-card" routerLink="/customer/booking">
          <mat-card-content>
            <mat-icon>add_shopping_cart</mat-icon>
            <h3>Booking Service</h3>
            <p>Create a new booking</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/tracking">
          <mat-card-content>
            <mat-icon>track_changes</mat-icon>
            <h3>Tracking</h3>
            <p>Track your packages</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/previous-bookings">
          <mat-card-content>
            <mat-icon>history</mat-icon>
            <h3>Previous Bookings</h3>
            <p>View booking history</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/feedback">
          <mat-card-content>
            <mat-icon>feedback</mat-icon>
            <h3>Add Feedback</h3>
            <p>Provide feedback for delivered packages</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/cancel-booking">
          <mat-card-content>
            <mat-icon>cancel</mat-icon>
            <h3>Cancel Booking</h3>
            <p>Cancel your bookings</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/contact-support">
          <mat-card-content>
            <mat-icon>support_agent</mat-icon>
            <h3>Contact Support</h3>
            <p>Get help and support</p>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
  .dashboard-container {
    min-height: 100vh;
    background:
      radial-gradient(900px 320px at 10% -10%, rgba(0,150,136,.10), transparent 60%),
      linear-gradient(135deg, #f4f7fa 0%, #e0f2f1 100%);
    position: relative;
    isolation: isolate;
    animation: fadeIn .45s ease-in-out both;
  }
  .dashboard-container::before {
    content: "";
    position: absolute;
    inset: -20% -10% auto -10%;
    height: 80%;
    background: radial-gradient(50% 40% at 85% 15%, rgba(255,152,0,.12), transparent 60%);
    filter: blur(12px);
    animation: drift 14s ease-in-out infinite alternate;
    pointer-events: none;
    z-index: -1;
  }

  .spacer { flex: 1 1 auto; }

  /* Welcome */
  .welcome-section {
    text-align: center;
    padding: 48px 20px 28px;
    color: var(--primary-color);
    animation: revealUp .5s .05s both;
  }
  .welcome-section h2 {
    margin: 0 0 10px 0;
    font-size: 2.4rem;
    font-weight: 800;
    color: var(--primary-color);
    letter-spacing: .2px;
    position: relative;
    display: inline-block;
    padding-bottom: 8px;
  }
  .welcome-section h2::after {
    content: "";
    position: absolute;
    left: 50%;
    bottom: 0;
    transform: translateX(-50%);
    width: 160px;
    height: 4px;
    border-radius: 4px;
    background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
    box-shadow: 0 6px 14px rgba(0,150,136,.25);
  }
  .welcome-section p {
    margin: 8px 0 0;
    font-size: 1.05rem;
    color: var(--text-secondary);
    opacity: .95;
  }

  /* Grid */
  .menu-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 24px;
    padding: 24px;
    max-width: 1200px;
    margin: 0 auto 40px;
    animation: revealUp .5s .1s both;
  }

  /* Cards */
  .menu-card {
    cursor: pointer;
    background: var(--surface-color);
    border-radius: var(--border-radius);
    box-shadow: var(--card-shadow);
    text-align: center;
    position: relative;
    overflow: hidden;
    transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
    border: 2px solid rgba(0,150,136,.14);
    backdrop-filter: blur(6px);
  }
  /* gradient border glow */
  .menu-card::before {
    content: "";
    position: absolute;
    inset: 0;
    padding: 1px;
    border-radius: inherit;
    background: linear-gradient(135deg, rgba(0,150,136,.18), rgba(255,152,0,.18));
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
            mask-composite: exclude;
    pointer-events: none;
  }
  .menu-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 14px 36px rgba(0,0,0,.14);
    border-color: rgba(0,150,136,.25);
  }

  .menu-card mat-card-content {
    padding: 32px 22px;
  }

  .menu-card mat-icon {
    font-size: 2.8rem;
    color: var(--primary-color);
    margin-bottom: 18px;
    background: rgba(0,150,136,.10);
    padding: 14px;
    border-radius: 16px;
    box-shadow: 0 10px 20px rgba(0,150,136,.18);
    transition: transform .25s ease, filter .25s ease;
  }
  .menu-card:hover mat-icon {
    transform: translateY(-3px) scale(1.05) rotate(-2deg);
    filter: brightness(1.05);
  }

  .menu-card h3 {
    margin: 0 0 8px 0;
    color: var(--accent-color);
    font-size: 1.25rem;
    font-weight: 700;
    letter-spacing: .2px;
  }
  .menu-card p {
    margin: 0;
    color: var(--text-secondary);
    font-size: 0.98rem;
    line-height: 1.45;
  }

  /* Focus state if cards are buttons/links */
  .menu-card:focus-visible {
    outline: none;
    box-shadow: 0 0 0 4px rgba(0,150,136,.22);
  }

  /* Animations */
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(6px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes revealUp {
    from { opacity: 0; transform: translateY(18px) scale(.98); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes drift {
    from { transform: translate3d(0,0,0) scale(1); }
    to   { transform: translate3d(-3%,2%,0) scale(1.05); }
  }

  /* Responsive */
  @media (max-width: 900px) {
    .menu-grid { grid-template-columns: 1fr; }
    .welcome-section { padding: 36px 16px 20px; }
  }
`]

})
export class CustomerDashboardComponent implements OnInit {
  currentUser: any = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUserByRole('CUSTOMER');
    if (!this.currentUser || !this.authService.isCustomerAuthenticated()) {
      this.router.navigate(['/login']);
    }
  }

  logout() {
    this.authService.logoutByRole('CUSTOMER');
    this.router.navigate(['/login']);
  }
}