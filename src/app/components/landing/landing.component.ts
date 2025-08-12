import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule
  ],
  template: `
    <!-- Navigation Toolbar -->
    <mat-toolbar class="navbar">
      <div class="navbar-brand">
        <mat-icon class="brand-icon" aria-hidden="true">move_to_inbox</mat-icon>
        <span class="brand-text">Xpress Courier</span>
      </div>

      <span class="spacer"></span>

      <div class="navbar-links">
        <button mat-button (click)="scrollToFeatures()">
          <mat-icon class="btn-icon" aria-hidden="true">star</mat-icon>
          Features
        </button>
        <button mat-button (click)="scrollToServices()">
          <mat-icon class="btn-icon" aria-hidden="true">miscellaneous_services</mat-icon>
          Services
        </button>
        <button mat-button (click)="scrollToContact()">
          <mat-icon class="btn-icon" aria-hidden="true">contact_support</mat-icon>
          Contact
        </button>
        <button mat-button (click)="navigateToLogin()" class="login-btn">
          <mat-icon class="btn-icon" aria-hidden="true">login</mat-icon>
          Login
        </button>
        <button mat-raised-button color="accent" (click)="navigateToRegister()" class="register-btn">
          <mat-icon class="btn-icon" aria-hidden="true">person_add</mat-icon>
          Register
        </button>
      </div>
    </mat-toolbar>

    <div class="landing-container">
      <!-- Hero Section -->
      <div class="hero-section">
        <div class="hero-content">
          <div class="hero-text">
            <h1>Fast, Reliable Delivery You Can Count On</h1>
            <p>Send your parcels without the stress. With our courier service, you’ll know exactly where your package is, every step of the way, until it’s safely in the right hands.</p>

            <div class="hero-buttons">
              <button mat-raised-button color="primary" size="large" (click)="navigateToRegister()">
                <mat-icon aria-hidden="true">rocket_launch</mat-icon>
                &nbsp;Get Started
              </button>
              <!--
              <button mat-stroked-button color="primary" size="large" (click)="scrollToFeatures()">
                <mat-icon aria-hidden="true">menu_book</mat-icon>
                &nbsp;Learn More
              </button>
              -->
            </div>

            <!-- slim hero icon strip -->
            <div class="hero-icon-strip">
              <mat-icon aria-hidden="true">local_shipping</mat-icon>
              <mat-icon aria-hidden="true">track_changes</mat-icon>
              <mat-icon aria-hidden="true">schedule</mat-icon>
              <mat-icon aria-hidden="true">security</mat-icon>
              <mat-icon aria-hidden="true">payments</mat-icon>
              <mat-icon aria-hidden="true">support_agent</mat-icon>
            </div>
          </div>

          <div class="hero-image">
            <mat-icon class="hero-icon">local_shipping</mat-icon>
          </div>
        </div>
      </div>

      <!-- Features Section -->
      <div class="features-section" id="features">
        <h2>Here’s Why Customers Love Our Service</h2>
        <div class="features-grid">
          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">track_changes</mat-icon>
              <h3>Real-time Tracking</h3>
              <p>Track your parcels in real-time with our advanced tracking system.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">security</mat-icon>
              <h3>Secure Delivery</h3>
              <p>Your packages are handled with utmost care and security.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">schedule</mat-icon>
              <h3>Flexible Scheduling</h3>
              <p>Choose your preferred pickup and delivery times.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">support_agent</mat-icon>
              <h3>24/7 Support</h3>
              <p>Our customer support team is available 24/7.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">payments</mat-icon>
              <h3>Easy Payments</h3>
              <p>Multiple payment options available for your convenience.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <mat-icon class="feature-icon">speed</mat-icon>
              <h3>Fast Delivery</h3>
              <p>Express delivery options for quick package delivery.</p>
            </mat-card-content>
          </mat-card>
        </div>
      </div>

      <!-- Services Section -->
      <div class="services-section" id="services">
        <h2>Our Services</h2>
        <div class="services-grid">
          <mat-card class="service-card">
            <mat-card-header>
              <mat-card-title>
                <mat-icon aria-hidden="true">local_mall</mat-icon>&nbsp;Standard Delivery
              </mat-card-title>
              <mat-card-subtitle>
                <mat-icon aria-hidden="true">calendar_today</mat-icon>&nbsp;3-5 Business Days
              </mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Enjoy fast, reliable, and affordable delivery tailored for your everyday shipping needs, ensuring each parcel is handled with care and delivered on time, every time.</p>
              <ul class="icon-list">
                <li><mat-icon aria-hidden="true">visibility</mat-icon>Package tracking</li>
                <li><mat-icon aria-hidden="true">mark_email_read</mat-icon>Delivery confirmation</li>
                <li><mat-icon aria-hidden="true">headset_mic</mat-icon>Customer support</li>
              </ul>
            </mat-card-content>
          </mat-card>

          <mat-card class="service-card">
            <mat-card-header>
              <mat-card-title>
                <mat-icon aria-hidden="true">bolt</mat-icon>&nbsp;Express Delivery
              </mat-card-title>
              <mat-card-subtitle>
                <mat-icon aria-hidden="true">schedule</mat-icon>&nbsp;1-2 Business Days
              </mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Fast express delivery for urgent shipments.</p>
              <ul class="icon-list">
                <li><mat-icon aria-hidden="true">priority_high</mat-icon>Priority handling</li>
                <li><mat-icon aria-hidden="true">radar</mat-icon>Real-time tracking</li>
                <li><mat-icon aria-hidden="true">verified</mat-icon>Guaranteed delivery</li>
              </ul>
            </mat-card-content>
          </mat-card>

          <mat-card class="service-card">
            <mat-card-header>
              <mat-card-title>
                <mat-icon aria-hidden="true">today</mat-icon>&nbsp;Same Day Delivery
              </mat-card-title>
              <mat-card-subtitle>
                <mat-icon aria-hidden="true">flash_on</mat-icon>&nbsp;Same Day
              </mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Ultra-fast same day delivery for critical shipments.</p>
              <ul class="icon-list">
                <li><mat-icon aria-hidden="true">workspace_premium</mat-icon>Premium service</li>
                <li><mat-icon aria-hidden="true">person_pin_circle</mat-icon>Dedicated courier</li>
                <li><mat-icon aria-hidden="true">satellite_alt</mat-icon>Live tracking</li>
              </ul>
            </mat-card-content>
          </mat-card>

          <mat-card class="service-card">
            <mat-card-header>
              <mat-card-title>
                <mat-icon aria-hidden="true">public</mat-icon>&nbsp;International Delivery
              </mat-card-title>
              <mat-card-subtitle>
                <mat-icon aria-hidden="true">flight_takeoff</mat-icon>&nbsp;<span class="upcoming">Upcoming Service</span>
              </mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Fast and reliable international parcel delivery to major global destinations.</p>
              <ul class="icon-list">
                <li><mat-icon aria-hidden="true">language</mat-icon>Worldwide shipping coverage</li>
                <li><mat-icon aria-hidden="true">gavel</mat-icon>Customs clearance support</li>
                <li><mat-icon aria-hidden="true">my_location</mat-icon>Real-time package tracking</li>
              </ul>
            </mat-card-content>
          </mat-card>
        </div>
      </div>

      <!-- Contact Section -->
      <div class="contact-section" id="contact">
        <h2>Contact Us</h2>
        <div class="contact-info">
          <div class="contact-item">
            <mat-icon>phone</mat-icon>
            <div>
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>
          <div class="contact-item">
            <mat-icon>email</mat-icon>
            <div>
              <h4>Email</h4>
              <p>{{ supportEmail }}</p>
            </div>
          </div>
          <div class="contact-item">
            <mat-icon>location_on</mat-icon>
            <div>
              <h4>Address</h4>
              <p>123 Courier Street, Delivery City, DC 12345</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="footer">
        <div class="footer-content">
          <div class="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a (click)="navigateToLogin()"><mat-icon aria-hidden="true">chevron_right</mat-icon>Login</a></li>
              <li><a (click)="navigateToRegister()"><mat-icon aria-hidden="true">chevron_right</mat-icon>Register</a></li>
              <li><a (click)="scrollToFeatures()"><mat-icon aria-hidden="true">chevron_right</mat-icon>Services</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h3>Services</h3>
            <ul>
              <li><mat-icon aria-hidden="true">local_mall</mat-icon>Standard Delivery</li>
              <li><mat-icon aria-hidden="true">bolt</mat-icon>Express Delivery</li>
              <li><mat-icon aria-hidden="true">today</mat-icon>Same Day Delivery</li>
            </ul>
          </div>
          <div class="footer-section">
            <h3>Contact</h3>
            <ul>
              <li><mat-icon aria-hidden="true">call</mat-icon>Phone: +91 98765 43210</li>
              <li><mat-icon aria-hidden="true">mail</mat-icon>Email: {{ supportEmail }}</li>
              <li><mat-icon aria-hidden="true">place</mat-icon>Address: 123 Courier Street</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2024 Courier Service Management System. All rights reserved.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Navigation Toolbar */
    .navbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: var(--surface-color);
      box-shadow: 0 2px 12px rgba(0,0,0,0.07);
      position: fixed;
      top: 0; left: 0; right: 0;
      z-index: 1000;
      padding: 0 72px;
      height: 64px;
      border-bottom: 2px solid #e0f2f1;
      backdrop-filter: saturate(130%) blur(6px);
      transition: box-shadow .25s ease, background .25s ease, transform .4s ease;
      animation: slideDown .5s ease-out both;
    }
    .navbar:hover { box-shadow: 0 6px 24px rgba(0,0,0,.12); }

    .navbar-links{
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 30px;
    }

    .navbar-brand .brand-icon {
      color: var(--primary-color);
      font-size: 2em;
      transform-origin: center;
      transition: transform .25s ease;
      margin-right: 10px;
    }
    .navbar-brand .brand-icon:hover { transform: rotate(-6deg) scale(1.05); }

    .brand-text {
      font-size: 1.4em;
      font-weight: bold;
      color: var(--primary-color);
      letter-spacing: .3px;
    }

    .btn-icon { font-size: 18px; margin-right: 6px; }

    /* animated underline for nav buttons */
    .navbar-links button {
      position: relative;
      color: var(--primary-color);
      font-size: 16px;
      font-weight: 600;
      background: none;
      border-radius: 6px;
      transition: background .2s ease, transform .2s ease;
      overflow: hidden;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 0 10px;
      height: 36px;
    }
    .navbar-links button::after {
      content: "";
      position: absolute;
      left: 12px; right: 12px; bottom: 6px;
      height: 2px;
      background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
      transform: scaleX(0);
      transform-origin: left;
      transition: transform .25s ease;
    }
    .navbar-links button:hover { background: #e0f2f1; transform: translateY(-1px); }
    .navbar-links button:hover::after { transform: scaleX(1); }

    .register-btn {
      background: linear-gradient(135deg, var(--accent-color), #ffb57a);
      color: #fff;
      border-radius: 6px;
      margin-left: 8px;
      font-weight: 600;
      box-shadow: 0 6px 14px rgba(255,152,0,.25);
      transition: transform .2s ease, box-shadow .2s ease, filter .2s ease;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .register-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(255,152,0,.3);
      filter: brightness(1.02);
    }

    .landing-container { margin-top: 64px; background: var(--background-color); }

    /* Hero */
    .hero-section {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 80px 24px 60px 24px;
      background:
        radial-gradient(1200px 400px at 10% 0%, rgba(0,150,136,.06), transparent 60%),
        linear-gradient(135deg, #e0f2f1 0%, #f4f7fa 100%);
      color: var(--text-primary);
      min-height: 60vh;
      position: relative;
      isolation: isolate;
      overflow: hidden;
    }
    .hero-section::before {
      content: "";
      position: absolute;
      inset: -20%;
      background: radial-gradient(60% 40% at 70% 10%, rgba(255,255,255,.6), transparent 60%);
      animation: drift 12s ease-in-out infinite alternate;
      pointer-events: none;
      z-index: -1;
    }

    .hero-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 1000px;
      width: 100%;
      gap: 40px;
      animation: revealUp .6s .1s both;
    }

    .hero-text h1 {
      font-size: 2.8em;
      font-weight: 700;
      margin-bottom: 20px;
      color: var(--primary-color);
      letter-spacing: .2px;
    }
    .hero-text p { font-size: 1.1em; margin-bottom: 30px; color: var(--text-secondary); }

    .hero-buttons button {
      padding: 10px 28px;
      font-size: 1.1em;
      border-radius: 8px;
      font-weight: 600;
      transition: transform .2s ease, box-shadow .2s ease, background .2s ease, color .2s ease;
      will-change: transform;
      display: inline-flex;
      align-items: center;
    }
    .hero-buttons .mat-raised-button {
      background: linear-gradient(135deg, var(--primary-color), #35b7a6);
      color: #fff;
      box-shadow: 0 10px 22px rgba(0,150,136,.25);
    }
    .hero-buttons .mat-raised-button:hover {
      transform: translateY(-3px);
      box-shadow: 0 14px 28px rgba(0,150,136,.28);
    }
    .hero-buttons .mat-stroked-button {
      border: 2px solid var(--primary-color);
      color: var(--primary-color);
      background: #fff;
    }
    .hero-buttons .mat-stroked-button:hover {
      color: #fff;
      background: var(--primary-color);
      transform: translateY(-2px);
    }

    .hero-icon-strip {
      display: flex;
      gap: 16px;
      margin-top: 18px;
      opacity: .9;
      flex-wrap: wrap;
    }
    .hero-icon-strip mat-icon {
      color: var(--primary-color);
      background: rgba(0,150,136,0.08);
      border-radius: 8px;
      padding: 8px;
      font-size: 22px;
      box-shadow: 0 6px 14px rgba(0,150,136,0.15);
      animation: floatY 5.5s ease-in-out infinite;
    }
    .hero-icon-strip mat-icon:nth-child(2) { animation-delay: .2s; }
    .hero-icon-strip mat-icon:nth-child(3) { animation-delay: .4s; }
    .hero-icon-strip mat-icon:nth-child(4) { animation-delay: .6s; }
    .hero-icon-strip mat-icon:nth-child(5) { animation-delay: .8s; }
    .hero-icon-strip mat-icon:nth-child(6) { animation-delay: 1s; }

    .hero-image .hero-icon {
      font-size: 10em;
      color: var(--primary-color);
      opacity: 0.13;
      animation: floatY 5.5s ease-in-out infinite;
      transform-origin: 50% 60%;
    }

    /* Features */
    .features-section { padding: 60px 20px; background: #fff; }
    .features-grid {
      display: grid;
      justify-content: center;
      grid-template-columns: repeat(2, 400px);
      gap: 40px;
      margin-top: 20px;
    }
    .features-section h2 {
      text-align: center;
      font-size: 2.2em;
      margin-bottom: 40px;
      color: var(--primary-color);
      animation: revealUp .6s .05s both;
    }

    .feature-card {
      padding: 15px;
      text-align: center;
      background: var(--surface-color);
      border-radius: var(--border-radius);
      box-shadow: var(--card-shadow);
      transition: box-shadow .25s ease, transform .25s ease;
      position: relative;
      overflow: hidden;
    }
    .feature-card::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      padding: 1px;
      background: linear-gradient(135deg, rgba(0,150,136,.15), rgba(255,152,0,.15));
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      -webkit-mask-composite: xor;
              mask-composite: exclude;
      pointer-events: none;
    }
    .feature-card:hover { box-shadow: 0 8px 32px rgba(0,0,0,0.13); transform: translateY(-6px); }

    .feature-icon {
      font-size: 2.5em;
      color: var(--accent-color);
      margin-bottom: 15px;
      filter: drop-shadow(0 8px 18px rgba(255,152,0,.25));
      transition: transform .25s ease;
    }
    .feature-card:hover .feature-icon { transform: scale(1.06) rotate(-2deg); }
    .feature-card h3 { color: var(--primary-color); }
    .feature-card p { color: var(--text-secondary); }

    /* Services */
    .services-section { padding: 60px 20px; background: #f4f7fa; }
    .services-grid {
      display: grid;
      justify-content: center;
      grid-template-columns: repeat(2, 400px);
      gap: 40px;
      margin-top: 20px;
    }
    .services-section h2 {
      text-align: center;
      font-size: 2.2em;
      margin-bottom: 40px;
      color: var(--primary-color);
      animation: revealUp .6s .05s both;
    }

    .service-card {
      background: var(--surface-color);
      border-radius: var(--border-radius);
      box-shadow: var(--card-shadow);
      transition: box-shadow .25s ease, transform .25s ease;
      position: relative;
      overflow: hidden;
    }
    .service-card::after {
      content: "";
      position: absolute;
      inset: -40% 0 auto 0;
      height: 140%;
      background: linear-gradient(120deg, transparent 20%, rgba(255,255,255,.55) 45%, transparent 70%);
      transform: translateX(-120%);
      transition: transform .7s ease;
      pointer-events: none;
    }
    .service-card:hover::after { transform: translateX(120%); }
    .service-card:hover { box-shadow: 0 8px 32px rgba(0,0,0,0.13); transform: translateY(-6px); }
    .service-card h3 { color: var(--accent-color); }
    .service-card mat-card-subtitle { color: var(--primary-color); font-weight: bold; }
    .upcoming{ color: #ff9800; }

    .icon-list {
      list-style: none;
      padding: 0;
      margin: 10px 0 0 0;
      display: grid;
      gap: 6px;
    }
    .icon-list li {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--text-primary);
    }
    .icon-list li mat-icon {
      color: var(--primary-color);
      font-size: 20px;
    }

    /* Contact */
    .contact-section { padding: 60px 20px; background: #fff; }
    .contact-section h2 {
      text-align: center;
      font-size: 2.2em;
      margin-bottom: 40px;
      color: var(--primary-color);
      animation: revealUp .6s .05s both;
    }
    .contact-info{
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 60px;
      text-align: center;
      flex-wrap: wrap;
    }
    .contact-item { display: flex; align-items: center; gap: 14px; }
    .contact-item mat-icon {
      color: var(--primary-color);
      transition: transform .25s ease;
      background: rgba(0,150,136,0.08);
      padding: 10px;
      border-radius: 10px;
      box-shadow: 0 6px 14px rgba(0,150,136,0.15);
    }
    .contact-item:hover mat-icon { transform: translateY(-4px) scale(1.06); }

    /* Footer */
    .footer { background: var(--primary-color); color: #fff; padding: 32px 20px 16px; }
    .footer-content{
      padding: 0 12rem;
      display: flex;
      align-item: center;
      justify-content: space-between;
      gap: 24px;
      flex-wrap: wrap;
    }
    .footer-section h3 { color: var(--accent-color); }
    .footer-section ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
    .footer-section a, .footer-section li {
      color: #e0f2f1;
      transition: color .2s ease, transform .2s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .footer-section a:hover { color: #fff; transform: translateX(2px); }
    .footer-bottom { text-align: center; padding-top: 15px; border-top: 1px solid #26a69a; font-size: 0.95em; opacity: .95; }

    /* Section reveal delays for grids */
    .features-grid .feature-card:nth-child(1),
    .services-grid .service-card:nth-child(1) { animation: revealUp .5s .05s both; }
    .features-grid .feature-card:nth-child(2),
    .services-grid .service-card:nth-child(2) { animation: revealUp .5s .12s both; }
    .features-grid .feature-card:nth-child(3),
    .services-grid .service-card:nth-child(3) { animation: revealUp .5s .19s both; }
    .features-grid .feature-card:nth-child(4),
    .services-grid .service-card:nth-child(4) { animation: revealUp .5s .26s both; }

    /* Keyframes */
    @keyframes slideDown { from { transform: translateY(-100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
    @keyframes floatY { 0% { transform: translateY(0) } 50% { transform: translateY(-8px) } 100% { transform: translateY(0) } }
    @keyframes revealUp { from { opacity: 0; transform: translateY(18px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
    @keyframes drift { from { transform: translate3d(0,0,0) scale(1); } to { transform: translate3d(-4%,2%,0) scale(1.05); } }

    /* Reduced motion accessibility */
    @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }

    /* Responsive Design */
    @media (max-width: 1024px) {
      .hero-content { flex-direction: column; text-align: center; gap: 30px; }
      .hero-text h1 { font-size: 2.2em; }
      .hero-image .hero-icon { font-size: 7em; }
    }
    @media (max-width: 768px) {
      .navbar { padding: 0 10px; }
      .navbar-links { display: none; }
      .hero-section { padding: 40px 10px; min-height: 40vh; }
      .features-section, .services-section, .contact-section { padding: 40px 10px; }
      .features-grid, .services-grid { grid-template-columns: minmax(260px, 1fr); gap: 20px; }
      .footer-content { padding: 0; flex-direction: column; align-items: center; }
    }
    @media (max-width: 480px) {
      .hero-text h1 { font-size: 1.5em; }
      .hero-buttons button { width: 100%; max-width: 240px; }
    }
  `]
})
export class LandingComponent {
  supportEmail = 'support@courierservice.com';

  constructor(private router: Router) { }

  navigateToLogin() { this.router.navigate(['/login']); }
  navigateToRegister() { this.router.navigate(['/register']); }

  scrollToFeatures() { document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }); }
  scrollToServices() { document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }
  scrollToContact() { document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }
}
