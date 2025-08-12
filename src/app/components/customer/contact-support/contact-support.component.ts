import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-contact-support',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule
  ],
  template: `
    <div class="contact-support-container">
      <mat-card class="contact-card">
        <mat-card-header>
          <mat-card-title>
            <mat-icon class="support-icon">support_agent</mat-icon>
            Contact Support
          </mat-card-title>
          <mat-card-subtitle>Get help and support for your courier services</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="support-info">
            <h3>How can we help you?</h3>
            <p>Our support team is available 24/7 to assist you with any questions or concerns about your courier services.</p>
            
            <div class="contact-methods">
              <div class="contact-method">
                <mat-icon>phone</mat-icon>
                <div>
                  <strong>Phone Support:</strong>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div class="contact-method">
                <mat-icon>email</mat-icon>
                <div>
                  <strong>Email Support:</strong>
                  <p>support&#64;courierservice.com</p>
                </div>
              </div>
              
              <div class="contact-method">
                <mat-icon>schedule</mat-icon>
                <div>
                  <strong>Support Hours:</strong>
                  <p>24/7 Available</p>
                </div>
              </div>
            </div>

            <div class="additional-info">
              <h4>Common Support Topics:</h4>
              <ul>
                <li>Booking assistance and modifications</li>
                <li>Package tracking and delivery status</li>
                <li>Payment and billing inquiries</li>
                <li>Technical support for the application</li>
                <li>General courier service information</li>
              </ul>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .contact-support-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }

    .contact-card {
      margin-bottom: 20px;
    }

    .support-icon {
      margin-right: 10px;
      vertical-align: middle;
    }

    .support-info {
      margin-bottom: 30px;
    }

    .support-info h3 {
      color: #1976d2;
      margin-bottom: 15px;
    }

    .support-info p {
      color: #666;
      line-height: 1.6;
      margin-bottom: 20px;
    }

    .contact-methods {
      display: grid;
      gap: 15px;
      margin-bottom: 30px;
    }

    .contact-method {
      display: flex;
      align-items: center;
      padding: 15px;
      background-color: #f5f5f5;
      border-radius: 8px;
      border-left: 4px solid #1976d2;
    }

    .contact-method mat-icon {
      margin-right: 15px;
      color: #1976d2;
    }

    .contact-method strong {
      display: block;
      color: #333;
      margin-bottom: 5px;
    }

    .contact-method p {
      margin: 0;
      color: #666;
    }

    .additional-info {
      margin-top: 30px;
      padding: 20px;
      background-color: #f9f9f9;
      border-radius: 8px;
      border-left: 4px solid #4caf50;
    }

    .additional-info h4 {
      color: #4caf50;
      margin-bottom: 15px;
    }

    .additional-info ul {
      margin: 0;
      padding-left: 20px;
    }

    .additional-info li {
      color: #666;
      line-height: 1.8;
      margin-bottom: 8px;
    }
  `]
})
export class ContactSupportComponent {
  constructor() {}
} 