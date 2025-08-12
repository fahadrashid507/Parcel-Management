import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { PaymentService } from '../../../services/payment.service';

@Component({
  selector: 'app-invoice',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="invoice-container">
      <mat-card class="invoice-card">
        <mat-card-header>
          <mat-card-title>Invoice Details</mat-card-title>
          <mat-card-subtitle>Booking ID: {{ invoiceData?.bookingId }}</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content *ngIf="invoiceData; else loading">
          <div class="invoice-section">
            <h3>Payment Information</h3>
            <div class="info-grid">
              <div class="info-item">
                <strong>Payment ID:</strong> {{ invoiceData.paymentId }}
              </div>
              <div class="info-item">
                <strong>Transaction ID:</strong> {{ invoiceData.transactionId }}
              </div>
              <div class="info-item">
                <strong>Invoice Number:</strong> {{ invoiceData.invoiceNumber }}
              </div>
              <div class="info-item">
                <strong>Amount:</strong> ₹{{ invoiceData.serviceCost }}
              </div>
            </div>
          </div>

          <div class="invoice-section">
            <h3>Receiver Information</h3>
            <div class="info-grid">
              <div class="info-item">
                <strong>Name:</strong> {{ invoiceData.receiverName }}
              </div>
              <div class="info-item">
                <strong>Address:</strong> {{ invoiceData.receiverAddress }}
              </div>
              <div class="info-item">
                <strong>PIN:</strong> {{ invoiceData.receiverPin }}
              </div>
              <div class="info-item">
                <strong>Mobile:</strong> {{ invoiceData.receiverMobile }}
              </div>
            </div>
          </div>

          <div class="invoice-section">
            <h3>Parcel Information</h3>
            <div class="info-grid">
              <div class="info-item">
                <strong>Weight:</strong> {{ invoiceData.parcelWeight }}g
              </div>
              <div class="info-item">
                <strong>Contents:</strong> {{ invoiceData.parcelContents }}
              </div>
              <div class="info-item">
                <strong>Delivery Type:</strong> {{ invoiceData.deliveryType }}
              </div>
              <div class="info-item">
                <strong>Packing:</strong> {{ invoiceData.packingPreference }}
              </div>
            </div>
          </div>

          <div class="invoice-section">
            <h3>Timing Information</h3>
            <div class="info-grid">
              <div class="info-item">
                <strong>Pickup Time:</strong> {{ invoiceData.pickupTime | date:'medium' }}
              </div>
              <div class="info-item">
                <strong>Drop-off Time:</strong> {{ invoiceData.dropoffTime | date:'medium' }}
              </div>
              <div class="info-item">
                <strong>Payment Time:</strong> {{ invoiceData.paymentTime | date:'medium' }}
              </div>
            </div>
          </div>

          <div class="invoice-actions">
            <button mat-raised-button color="primary" (click)="downloadInvoice()">
              Download Invoice
            </button>
            <button mat-button (click)="goBack()">
              Back to Dashboard
            </button>
          </div>
        </mat-card-content>

        <ng-template #loading>
          <div class="loading-container">
            <mat-spinner diameter="50"></mat-spinner>
            <p>Loading invoice...</p>
          </div>
        </ng-template>
      </mat-card>
    </div>
  `,
  styles: [`
    .invoice-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }

    .invoice-card {
      margin-bottom: 20px;
    }

    .invoice-section {
      margin-bottom: 30px;
    }

    .invoice-section h3 {
      color: #1976d2;
      border-bottom: 2px solid #1976d2;
      padding-bottom: 5px;
      margin-bottom: 15px;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 15px;
    }

    .info-item {
      padding: 10px;
      background-color: #f5f5f5;
      border-radius: 5px;
    }

    .invoice-actions {
      display: flex;
      gap: 10px;
      justify-content: center;
      margin-top: 30px;
    }

    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 40px;
    }

    .loading-container p {
      margin-top: 20px;
      color: #666;
    }
  `]
})
export class InvoiceComponent implements OnInit {
  invoiceData: any = null;
  bookingId = '';

  constructor(
    private paymentService: PaymentService,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.bookingId = params['bookingId'];
      this.loadInvoice();
    });
  }

  loadInvoice() {
    this.paymentService.generateInvoice(this.bookingId).subscribe({
      next: (response) => {
        if (response.success) {
          this.invoiceData = response.invoiceData;
        } else {
          this.snackBar.open(response.message || 'Failed to load invoice', 'Close', { duration: 3000 });
        }
      },
      error: (error) => {
        this.snackBar.open('Failed to load invoice', 'Close', { duration: 3000 });
      }
    });
  }

  downloadInvoice() {
    // Implementation for downloading invoice
    this.snackBar.open('Download started...', 'Close', { duration: 2000 });
  }

  goBack() {
    // Navigate back to dashboard
  }
}