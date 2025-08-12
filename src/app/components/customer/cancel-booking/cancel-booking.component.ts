import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CancelBookingService } from '../../../services/cancel-booking.service';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';

@Component({
  selector: 'app-cancel-booking',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatDialogModule
  ],
  template: `
    <div class="cancel-booking-container">
      <mat-card class="cancel-card">
        <mat-card-header>
          <mat-card-title>Cancel Booking</mat-card-title>
          <mat-card-subtitle>Enter your Booking ID to cancel your booking</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="cancelForm" (ngSubmit)="cancelBooking()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Booking ID</mat-label>
              <input matInput formControlName="bookingId" 
                     placeholder="Enter your booking ID">
              <mat-error *ngIf="cancelForm.get('bookingId')?.hasError('required')">
                Booking ID is required
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="warn" 
                      type="submit" 
                      [disabled]="cancelForm.invalid || isLoading">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Cancel Booking</span>
              </button>
            </div>
          </form>

          <div class="warning-message">
            <p><strong>Note:</strong> Only bookings with 'Booked' status can be cancelled.</p>
            <p>Cancelled bookings will be marked as 'Cancelled' and cannot be undone.</p>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  .cancel-booking-container {
    padding: 28px;
    max-width: 520px;
    margin: 40px auto;
    background: linear-gradient(135deg, #ffffff 0%, #f4f7fa 100%);
    border-radius: 16px;
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.12);
    animation: fadeIn 0.4s ease-in-out both;
  }

  .cancel-card {
    margin-bottom: 24px;
    border-radius: 12px;
    background: var(--surface-color);
    box-shadow: var(--card-shadow);
    padding: 20px;
    border: 1px solid rgba(0, 150, 136, 0.15);
  }

  .full-width {
    width: 100%;
    margin-bottom: 20px;
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 24px;
    gap: 16px;
  }

  .form-actions .mat-raised-button {
    padding: 10px 28px;
    border-radius: 8px;
    font-weight: 600;
    font-size: 1rem;
    transition: all 0.3s ease;
  }

  .form-actions .mat-primary {
    background: var(--primary-color);
    color: white;
  }

  .form-actions .mat-primary:hover {
    background: #00796b;
    box-shadow: 0 6px 16px rgba(0, 150, 136, 0.3);
  }

  .form-actions .mat-accent {
    background: var(--accent-color);
    color: white;
  }

  .form-actions .mat-accent:hover {
    background: #c51162;
    box-shadow: 0 6px 16px rgba(197, 17, 98, 0.3);
  }

  /* Warning Message Box */
  .warning-message {
    margin-top: 28px;
    padding: 16px 18px;
    background: linear-gradient(135deg, #fff8e1 0%, #ffecb3 100%);
    border: 1px solid #ffe082;
    border-radius: 8px;
    color: #8d6e00;
    font-size: 0.95rem;
    line-height: 1.4;
    box-shadow: 0 3px 12px rgba(255, 193, 7, 0.15);
    animation: pulseWarning 1.5s infinite;
    position: relative;
    padding-left: 42px;
  }

  .warning-message::before {
    content: "⚠️";
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 1.2rem;
  }

  .warning-message p {
    margin: 5px 0;
  }

  /* Animations */
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes pulseWarning {
    0%, 100% { box-shadow: 0 3px 12px rgba(255, 193, 7, 0.15); }
    50% { box-shadow: 0 3px 18px rgba(255, 193, 7, 0.35); }
  }
`]

})
export class CancelBookingComponent implements OnInit {
  cancelForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private cancelBookingService: CancelBookingService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private authService: AuthService,
    private router: Router
  ) {
    this.cancelForm = this.fb.group({
      bookingId: ['', Validators.required]
    });
  }

  ngOnInit() {
    // Check if customer is properly authenticated
    const currentUser = this.authService.getCurrentUserByRole('CUSTOMER');
    const isCustomerAuthenticated = this.authService.isCustomerAuthenticated();
    
    console.log('Customer authentication check:');
    console.log('Current user:', currentUser);
    console.log('Is customer authenticated:', isCustomerAuthenticated);
    console.log('Customer token:', localStorage.getItem('customer_token'));
    console.log('Officer token:', localStorage.getItem('officer_token'));
    
    if (!currentUser || !isCustomerAuthenticated) {
      console.log('Customer not authenticated, redirecting to login');
      this.snackBar.open('Please login as a customer', 'Close', { duration: 3000 });
      this.router.navigate(['/login']);
      return;
    }
    
    console.log('Customer is authenticated:', currentUser.customerName);
  }

  cancelBooking() {
    if (this.cancelForm.valid) {
      const bookingId = this.cancelForm.get('bookingId')?.value;
      
      // Show confirmation dialog
      const dialogRef = this.dialog.open(ConfirmCancelDialog, {
        width: '400px',
        data: { bookingId }
      });

      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.performCancellation(bookingId);
        }
      });
    }
  }

  private performCancellation(bookingId: string) {
    this.isLoading = true;

    // Debug: Check authentication before making request
    const currentUser = this.authService.getCurrentUserByRole('CUSTOMER');
    const isCustomerAuthenticated = this.authService.isCustomerAuthenticated();
    const customerToken = localStorage.getItem('customer_token');
    
    console.log('Before cancellation - Authentication check:');
    console.log('Current user:', currentUser);
    console.log('Is customer authenticated:', isCustomerAuthenticated);
    console.log('Customer token available:', !!customerToken);
    console.log('Customer token:', customerToken ? customerToken.substring(0, 50) + '...' : 'null');
    console.log('Officer token:', localStorage.getItem('officer_token'));
    console.log('Booking ID to cancel:', bookingId);

    if (!customerToken) {
      this.isLoading = false;
      console.error('No customer token found');
      this.snackBar.open('Authentication error. Please login again.', 'Close', { duration: 3000 });
      this.router.navigate(['/login']);
      return;
    }

    this.cancelBookingService.cancelCustomerBooking(bookingId).subscribe({
      next: (response) => {
        this.isLoading = false;
        console.log('Cancellation response:', response);
        if (response.success) {
          this.snackBar.open(response.message, 'Close', { duration: 5000 });
          this.cancelForm.reset();
        } else {
          this.snackBar.open(response.message || 'Cancellation failed', 'Close', { duration: 3000 });
        }
      },
      error: (error) => {
        this.isLoading = false;
        console.error('Cancellation error:', error);
        console.error('Error details:', error.error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
        
        let errorMessage = 'Cancellation failed. Please try again.';
        if (error.error && error.error.message) {
          errorMessage = error.error.message;
        } else if (error.status === 401) {
          errorMessage = 'Authentication failed. Please login again.';
          this.router.navigate(['/login']);
        } else if (error.status === 404) {
          errorMessage = 'Booking not found. Please check the booking ID.';
        } else if (error.status === 403) {
          errorMessage = 'You can only cancel your own bookings.';
        }
        
        this.snackBar.open(errorMessage, 'Close', { duration: 3000 });
      }
    });
  }
}

// Confirmation Dialog Component
@Component({
  selector: 'confirm-cancel-dialog',
  template: `
    <h2 mat-dialog-title>Confirm Cancellation</h2>
    <mat-dialog-content>
      <p>Are you sure you want to cancel booking <strong>{{ data.bookingId }}</strong>?</p>
      <p>This action cannot be undone.</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>No, Keep Booking</button>
      <button mat-raised-button color="warn" [mat-dialog-close]="true">Yes, Cancel Booking</button>
    </mat-dialog-actions>
  `,
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule]
})
export class ConfirmCancelDialog {
  constructor(@Inject(MAT_DIALOG_DATA) public data: { bookingId: string }) {}
}