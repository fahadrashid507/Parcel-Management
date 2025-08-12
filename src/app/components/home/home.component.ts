import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatGridListModule],
  template: `
    <div class="home-container">
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-content">
          <h1 class="hero-title">Courier Service Management System</h1>
          <p class="hero-subtitle">
            Fast, reliable, and secure parcel delivery services at your fingertips
          </p>
          <div class="hero-buttons">
            <button mat-raised-button color="primary" (click)="navigateToRegister()" class="hero-button">
              <mat-icon>person_add</mat-icon>
              Get Started
            </button>
            <button mat-stroked-button color="primary" (click)="navigateToLogin()" class="hero-button">
              <mat-icon>login</mat-icon>
              Login
            </button>
          </div>
        </div>
        <div class="hero-image">
          <div class="delivery-illustration">
            <mat-icon class="delivery-icon">local_shipping</mat-icon>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features-section">
        <h2 class="section-title">Our Services</h2>
        <div class="features-grid">
          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">schedule</mat-icon>
              <mat-card-title>Express Delivery</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Fast and reliable delivery within 24 hours to your doorstep.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">track_changes</mat-icon>
              <mat-card-title>Real-time Tracking</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Track your parcels in real-time with our advanced tracking system.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">security</mat-icon>
              <mat-card-title>Secure Handling</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Your parcels are handled with utmost care and security.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">payment</mat-icon>
              <mat-card-title>Easy Payment</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Multiple payment options for your convenience.</p>
            </mat-card-content>
          </mat-card>
        </div>
      </section>

      <!-- How It Works Section -->
      <section class="how-it-works-section">
        <h2 class="section-title">How It Works</h2>
        <div class="steps-container">
          <div class="step">
            <div class="step-number">1</div>
            <h3>Register & Login</h3>
            <p>Create your account and login to access our services</p>
          </div>
          <div class="step">
            <div class="step-number">2</div>
            <h3>Book Your Parcel</h3>
            <p>Fill in the details and book your parcel for delivery</p>
          </div>
          <div class="step">
            <div class="step-number">3</div>
            <h3>Track & Monitor</h3>
            <p>Track your parcel's journey in real-time</p>
          </div>
          <div class="step">
            <div class="step-number">4</div>
            <h3>Receive Delivery</h3>
            <p>Get your parcel delivered safely to your doorstep</p>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <div class="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of satisfied customers who trust us with their deliveries</p>
          <button mat-raised-button color="accent" (click)="navigateToRegister()" class="cta-button">
            Start Your Journey Today
          </button>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #f4f7fa 0%, #e0f2f1 100%);
    }
    .hero-section {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 80px 24px;
      max-width: 1200px;
      margin: 0 auto;
      min-height: 60vh;
      background: linear-gradient(135deg, #e0f2f1 0%, #f4f7fa 100%);
      border-radius: 0 0 32px 32px;
      box-shadow: 0 4px 32px rgba(0,0,0,0.04);
    }
    .hero-title {
      font-size: 3.2rem;
      font-weight: 700;
      color: var(--primary-color);
      margin-bottom: 20px;
      line-height: 1.2;
    }
    .hero-subtitle {
      font-size: 1.25rem;
      color: var(--text-secondary);
      margin-bottom: 40px;
      line-height: 1.6;
    }
    .hero-buttons {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }
    .hero-button {
      padding: 12px 28px;
      font-size: 1.1rem;
      border-radius: 8px;
      font-weight: 600;
    }
    .mat-raised-button.hero-button {
      background: var(--primary-color);
      color: #fff;
    }
    .mat-stroked-button.hero-button {
      border: 2px solid var(--primary-color);
      color: var(--primary-color);
      background: #fff;
    }
    .delivery-illustration {
      width: 260px;
      height: 260px;
      background: #e0f2f1;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 16px rgba(0,0,0,0.07);
    }
    .delivery-icon {
      font-size: 110px;
      color: var(--primary-color);
      opacity: 0.18;
    }
    .features-section {
      padding: 60px 24px;
      background: #fff;
    }
    .section-title {
      text-align: center;
      font-size: 2.2em;
      font-weight: 600;
      color: var(--primary-color);
      margin-bottom: 48px;
    }
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 32px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .feature-card {
      background: var(--surface-color);
      border-radius: var(--border-radius);
      box-shadow: var(--card-shadow);
      text-align: center;
      padding: 32px;
      transition: box-shadow 0.3s;
    }
    .feature-card:hover {
      box-shadow: 0 8px 32px rgba(0,0,0,0.13);
    }
    .mat-card-title, .mat-card-header .mat-icon {
      color: var(--primary-color);
    }
    .mat-card-content p {
      color: var(--text-secondary);
    }
    .how-it-works-section {
      padding: 60px 24px;
      background: #f4f7fa;
    }
    .steps-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 40px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .step {
      text-align: center;
      padding: 32px;
      background: var(--surface-color);
      border-radius: var(--border-radius);
      box-shadow: var(--card-shadow);
    }
    .step-number {
      width: 60px;
      height: 60px;
      background: var(--accent-color);
      color: #fff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      font-weight: 600;
      margin: 0 auto 20px;
    }
    .step h3 {
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--primary-color);
      margin-bottom: 16px;
    }
    .step p {
      color: var(--text-secondary);
    }
    .cta-section {
      padding: 60px 24px;
      background: var(--primary-color);
      text-align: center;
      border-radius: 32px 32px 0 0;
      box-shadow: 0 -4px 32px rgba(0,0,0,0.04);
    }
    .cta-content h2 {
      font-size: 2.2rem;
      font-weight: 600;
      color: #fff;
      margin-bottom: 20px;
    }
    .cta-content p {
      font-size: 1.15rem;
      color: #e0f2f1;
      margin-bottom: 40px;
    }
    .cta-button {
      padding: 16px 32px;
      font-size: 1.2rem;
      background: var(--accent-color);
      color: #fff;
      border-radius: 8px;
      font-weight: 600;
    }
    @media (max-width: 900px) {
      .hero-section { flex-direction: column; text-align: center; padding: 40px 10px; }
      .hero-title { font-size: 2.2rem; }
      .delivery-illustration { width: 180px; height: 180px; }
      .features-grid, .steps-container { grid-template-columns: 1fr; }
    }
  `]
})
export class HomeComponent {
  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  navigateToRegister(): void {
    this.router.navigate(['/register']);
  }

  navigateToLogin(): void {
    this.router.navigate(['/login']);
  }
} 