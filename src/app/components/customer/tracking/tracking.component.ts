import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TrackingService } from '../../../services/tracking.service';

@Component({
  selector: 'app-tracking',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="tracking-container">
      <mat-card class="tracking-card">
        <mat-card-header>
          <mat-card-title>Track Your Parcel</mat-card-title>
          <mat-card-subtitle>Enter your Booking ID to track your parcel status</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="trackingForm" (ngSubmit)="trackParcel()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Booking ID</mat-label>
              <input matInput formControlName="bookingId" 
                     placeholder="Enter your booking ID">
              <mat-error *ngIf="trackingForm.get('bookingId')?.hasError('required')">
                Booking ID is required
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="trackingForm.invalid || isLoading">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Track Parcel</span>
              </button>
            </div>
          </form>

          <div *ngIf="trackingData" class="tracking-result">
            <h3>Tracking Information</h3>
            <div class="tracking-grid">
              <div class="tracking-item">
                <strong>Booking ID:</strong> {{ trackingData.bookingId }}
              </div>
              <div class="tracking-item">
                <strong>Receiver Name:</strong> {{ trackingData.receiverName }}
              </div>
              <div class="tracking-item">
                <strong>Receiver Address:</strong> {{ trackingData.receiverAddress }}
              </div>
              <div class="tracking-item">
                <strong>Booking Date:</strong> {{ trackingData.createdAt | date:'medium' }}
              </div>
              <div class="tracking-item">
                <strong>Status:</strong> 
                <span class="status-badge" [class]="'status-' + trackingData.parcelStatus.toLowerCase()">
                  {{ trackingData.parcelStatus }}
                </span>
              </div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  :host {
    display: block;
    background:
      radial-gradient(800px 300px at 90% 10%, rgba(0,150,136,.08), transparent 60%),
      linear-gradient(135deg, #f4f7fa 0%, #e0f2f1 100%);
    min-height: 100vh;
    padding: 32px 0;
    animation: fadeIn .4s ease-in-out;
  }

  /* Tracking container */
  .tracking-container {
    max-width: 760px;
    margin: 0 auto;
    background: var(--surface-color);
    border-radius: var(--border-radius);
    box-shadow: 0 14px 36px rgba(0,0,0,.1), var(--card-shadow);
    padding: 40px 32px;
    border: 2px solid rgba(0,150,136,.14);
    backdrop-filter: blur(8px);
    animation: slideUp .5s .05s both;
    transition: transform .25s ease, box-shadow .25s ease;
  }
  .tracking-container:hover {
    transform: translateY(-4px);
    box-shadow: 0 18px 44px rgba(0,0,0,.14);
  }

  /* Heading with accent underline */
  h2 {
    color: var(--primary-color);
    font-weight: 800;
    margin-bottom: 24px;
    letter-spacing: .3px;
    position: relative;
    padding-bottom: 10px;
    text-align: center;
  }
  h2::after {
    content: "";
    position: absolute;
    left: 50%;
    bottom: 0;
    transform: translateX(-50%);
    width: 140px;
    height: 4px;
    border-radius: 4px;
    background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
    box-shadow: 0 6px 14px rgba(0,150,136,.25);
  }

  /* Form fields */
  .mat-form-field,
  .mat-mdc-form-field {
    margin-bottom: 24px;
    width: 100%;
  }

  /* Actions row */
  .tracking-actions {
    display: flex;
    justify-content: center;
    gap: 16px;
    margin-top: 32px;
  }

  .mat-raised-button,
  .mat-mdc-raised-button {
    border-radius: 10px;
    font-weight: 700;
    font-size: 1.06em;
    padding: 10px 22px;
    letter-spacing: .2px;
    transition: transform .2s ease, box-shadow .2s ease, filter .2s ease;
  }

  .mat-raised-button.mat-primary {
    background: linear-gradient(135deg, var(--primary-color), #35b7a6);
    color: #fff;
    box-shadow: 0 10px 22px rgba(0,150,136,.24);
  }
  .mat-raised-button.mat-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 28px rgba(0,150,136,.3);
    filter: brightness(1.03);
  }

  .mat-raised-button.mat-accent {
    background: linear-gradient(135deg, var(--accent-color), #ffb57a);
    color: #fff;
    box-shadow: 0 10px 22px rgba(255,152,0,.22);
  }
  .mat-raised-button.mat-accent:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 28px rgba(255,152,0,.28);
    filter: brightness(1.03);
  }

  /* Tracking result card */
  .tracking-result {
    margin-top: 32px;
    padding: 20px;
    border-radius: 12px;
    background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
    border: 2px solid #e0e0e0;
    box-shadow: 0 6px 18px rgba(0,0,0,0.08);
    animation: fadeIn .5s ease-in-out;
  }
  .tracking-result h3 {
    font-weight: 700;
    color: var(--primary-color);
    margin-bottom: 12px;
  }
  .tracking-result p {
    font-size: 0.95em;
    color: #495057;
    line-height: 1.5;
  }

  /* Status badges */
  .status-badge {
    display: inline-block;
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 0.85em;
    font-weight: 600;
    margin-top: 8px;
  }
  .status-delivered {
    background: #e8f5e8;
    color: #2e7d32;
    border: 1px solid #4caf50;
  }
  .status-in-transit {
    background: #fff8e1;
    color: #ff9800;
    border: 1px solid #ffc107;
  }
  .status-pending {
    background: #ffebee;
    color: #c62828;
    border: 1px solid #f44336;
  }

  /* Animations */
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(6px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Responsive */
  @media (max-width: 700px) {
    .tracking-container { padding: 24px 8px; }
    .tracking-actions { flex-direction: column; align-items: stretch; }
  }
`]

})
export class TrackingComponent {
  trackingForm: FormGroup;
  isLoading = false;
  trackingData: any = null;

  constructor(
    private fb: FormBuilder,
    private trackingService: TrackingService,
    private snackBar: MatSnackBar
  ) {
    this.trackingForm = this.fb.group({
      bookingId: ['', Validators.required]
    });
  }

  trackParcel() {
    if (this.trackingForm.valid) {
      this.isLoading = true;
      const bookingId = this.trackingForm.get('bookingId')?.value;

      this.trackingService.trackCustomerBooking(bookingId).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.trackingData = response.booking;
          } else {
            this.snackBar.open(response.message || 'Tracking failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.snackBar.open('Tracking failed. Please try again.', 'Close', { duration: 3000 });
        }
      });
    }
  }
} 