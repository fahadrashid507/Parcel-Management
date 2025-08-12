import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BookingService } from '../../../services/booking.service';
import { CancelBookingService } from '../../../services/cancel-booking.service';
import { BookingPage, Booking } from '../../../models/booking.model';

@Component({
  selector: 'app-all-bookings',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule
  ],
  template: `
    <div class="bookings-container">
      <mat-card class="bookings-card">
        <mat-card-header>
          <mat-card-title>All Bookings</mat-card-title>
          <mat-card-subtitle>View all customer bookings</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <!-- Bookings Table -->
          <div class="table-container">
            <table mat-table [dataSource]="bookings" class="bookings-table">
              <ng-container matColumnDef="customerId">
                <th mat-header-cell *matHeaderCellDef>Customer ID</th>
                <td mat-cell *matCellDef="let booking">{{ booking.customer?.id || booking.customerId }}</td>
              </ng-container>

              <ng-container matColumnDef="customerName">
                <th mat-header-cell *matHeaderCellDef>Customer Name</th>
                <td mat-cell *matCellDef="let booking">{{ booking.customer?.customerName || 'N/A' }}</td>
              </ng-container>

              <ng-container matColumnDef="bookingId">
                <th mat-header-cell *matHeaderCellDef>Booking ID</th>
                <td mat-cell *matCellDef="let booking">{{ booking.bookingId }}</td>
              </ng-container>

              <ng-container matColumnDef="bookingDate">
                <th mat-header-cell *matHeaderCellDef>Booking Date</th>
                <td mat-cell *matCellDef="let booking">{{ booking.createdAt | date:'medium' }}</td>
              </ng-container>

              <ng-container matColumnDef="receiverName">
                <th mat-header-cell *matHeaderCellDef>Receiver Name</th>
                <td mat-cell *matCellDef="let booking">{{ booking.receiverName }}</td>
              </ng-container>

              <ng-container matColumnDef="deliveryAddress">
                <th mat-header-cell *matHeaderCellDef>Delivery Address</th>
                <td mat-cell *matCellDef="let booking">{{ booking.receiverAddress }}</td>
              </ng-container>

              <ng-container matColumnDef="amount">
                <th mat-header-cell *matHeaderCellDef>Amount</th>
                <td mat-cell *matCellDef="let booking">₹{{ booking.parcelServiceCost | number:'1.2-2' }}</td>
              </ng-container>

              <ng-container matColumnDef="status">
                <th mat-header-cell *matHeaderCellDef>Status</th>
                <td mat-cell *matCellDef="let booking">
                  <span class="status-badge" [class]="'status-' + booking.parcelStatus.toLowerCase()">
                    {{ booking.parcelStatus }}
                  </span>
                </td>
              </ng-container>

              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>Actions</th>
                <td mat-cell *matCellDef="let booking">
                  <button mat-button color="primary" (click)="trackBooking(booking.bookingId)">
                    Track
                  </button>
                  <button mat-button color="warn" 
                          *ngIf="booking.parcelStatus === 'BOOKED'"
                          (click)="cancelBooking(booking.bookingId)">
                    Cancel
                  </button>
                  <!-- <button mat-button color="accent" (click)="testAuth()">
                    Test Auth
                  </button> -->
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
            </table>

            <mat-paginator 
              [length]="totalElements"
              [pageSize]="pageSize"
              [pageIndex]="currentPage"
              [pageSizeOptions]="[5, 10, 25, 50]"
              (page)="onPageChange($event)">
            </mat-paginator>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .bookings-container {
      padding: 20px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .bookings-card {
      margin-bottom: 20px;
    }

    .table-container {
      margin-top: 20px;
    }

    .bookings-table {
      width: 100%;
    }

    .status-badge {
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 0.8em;
      font-weight: 500;
    }

    .status-new { background-color: #e3f2fd; color: #1976d2; }
    .status-booked { background-color: #e8f5e8; color: #2e7d32; }
    .status-in_transit { background-color: #fff3e0; color: #f57c00; }
    .status-delivered { background-color: #e8f5e8; color: #2e7d32; }
    .status-cancelled { background-color: #ffebee; color: #c62828; }
  `]
})
export class AllBookingsComponent implements OnInit {
  bookings: Booking[] = [];
  displayedColumns: string[] = ['customerId', 'customerName', 'bookingId', 'bookingDate', 'receiverName', 'deliveryAddress', 'amount', 'status', 'actions'];
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  totalPages = 0;

  constructor(
    private bookingService: BookingService,
    private cancelBookingService: CancelBookingService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadBookings();
  }

  loadBookings() {
    console.log('Loading all bookings...');
    this.bookingService.getAllBookings(this.currentPage, this.pageSize).subscribe({
      next: (response: BookingPage) => {
        console.log('Bookings response:', response);
        this.bookings = response.content || [];
        this.totalElements = response.totalElements || 0;
        this.totalPages = response.totalPages || 0;
        this.currentPage = response.currentPage || 0;
        console.log('Loaded bookings:', this.bookings);
      },
      error: (error: any) => {
        console.error('Error loading bookings:', error);
        this.snackBar.open('Failed to load bookings', 'Close', { duration: 3000 });
      }
    });
  }

  onPageChange(event: PageEvent) {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadBookings();
  }

  trackBooking(bookingId: string) {
    console.log('Tracking booking:', bookingId);
    this.router.navigate(['/officer/tracking'], {
      queryParams: { bookingId: bookingId }
    });
  }

  cancelBooking(bookingId: string) {
    console.log('=== Officer Cancellation Frontend Debug ===');
    console.log('Cancelling booking:', bookingId);
    console.log('Customer token:', localStorage.getItem('customer_token'));
    console.log('Officer token:', localStorage.getItem('officer_token'));
    
    if (confirm('Are you sure you want to cancel this booking?')) {
      console.log('User confirmed cancellation');
      
      this.cancelBookingService.cancelOfficerBooking(bookingId).subscribe({
        next: (response) => {
          console.log('Cancellation response:', response);
          if (response.success) {
            this.snackBar.open('Booking cancelled successfully', 'Close', { duration: 3000 });
            // Reload the bookings list
            this.loadBookings();
          } else {
            this.snackBar.open(response.message || 'Failed to cancel booking', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          console.error('Cancellation error:', error);
          console.error('Error status:', error.status);
          console.error('Error message:', error.message);
          console.error('Error response:', error.error);
          this.snackBar.open('Failed to cancel booking. Please try again.', 'Close', { duration: 3000 });
        }
      });
    } else {
      console.log('User cancelled the confirmation dialog');
    }
  }

  testAuth() {
    console.log('Testing authentication...');
    console.log('Customer token:', localStorage.getItem('customer_token'));
    console.log('Officer token:', localStorage.getItem('officer_token'));
    
    this.cancelBookingService.testAuthentication().subscribe({
      next: (response) => {
        console.log('Authentication test response:', response);
        this.snackBar.open('Auth test successful: ' + response, 'Close', { duration: 3000 });
      },
      error: (error) => {
        console.error('Authentication test error:', error);
        this.snackBar.open('Auth test failed: ' + error.message, 'Close', { duration: 3000 });
      }
    });
  }
}