import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FeedbackService } from '../../../services/feedback.service';
import { Feedback } from '../../../models/feedback.model';

@Component({
  selector: 'app-officer-feedback',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule
  ],
  template: `
    <div class="feedback-container">
      <mat-card class="feedback-card">
        <mat-card-header>
          <mat-card-title>Customer Feedback</mat-card-title>
          <mat-card-subtitle>View all customer feedback for delivered parcels</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="table-container">
            <table mat-table [dataSource]="feedbacks" class="feedback-table">
              <ng-container matColumnDef="orderId">
                <th mat-header-cell *matHeaderCellDef>Order ID</th>
                <td mat-cell *matCellDef="let feedback">{{ feedback.booking?.bookingId }}</td>
              </ng-container>

              <ng-container matColumnDef="customerName">
                <th mat-header-cell *matHeaderCellDef>Customer Name</th>
                <td mat-cell *matCellDef="let feedback">{{ feedback.customer?.customerName }}</td>
              </ng-container>

              <ng-container matColumnDef="description">
                <th mat-header-cell *matHeaderCellDef>Feedback Description</th>
                <td mat-cell *matCellDef="let feedback">{{ feedback.feedbackDescription }}</td>
              </ng-container>

              <ng-container matColumnDef="rating">
                <th mat-header-cell *matHeaderCellDef>Rating</th>
                <td mat-cell *matCellDef="let feedback">
                  <div class="rating">
                    <span *ngFor="let star of [1,2,3,4,5]" 
                          [class]="star <= feedback.rating ? 'star filled' : 'star'">
                      ★
                    </span>
                    <span class="rating-text">({{ feedback.rating }}/5)</span>
                  </div>
                </td>
              </ng-container>

              <ng-container matColumnDef="dateTime">
                <th mat-header-cell *matHeaderCellDef>Date & Time</th>
                <td mat-cell *matCellDef="let feedback">{{ feedback.createdAt | date:'medium' }}</td>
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
    .feedback-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .feedback-card {
      margin-bottom: 20px;
    }

    .table-container {
      margin-top: 20px;
    }

    .feedback-table {
      width: 100%;
    }

    .rating {
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .star {
      color: #ddd;
      font-size: 18px;
    }

    .star.filled {
      color: #ffd700;
    }

    .rating-text {
      margin-left: 5px;
      font-size: 12px;
      color: #666;
    }
  `]
})
export class OfficerFeedbackComponent implements OnInit {
  feedbacks: Feedback[] = [];
  displayedColumns: string[] = ['orderId', 'customerName', 'description', 'rating', 'dateTime'];
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;

  constructor(
    private feedbackService: FeedbackService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadFeedbacks();
  }

  loadFeedbacks() {
    this.feedbackService.getAllFeedbacks(this.currentPage, this.pageSize).subscribe({
      next: (response: any) => {
        this.feedbacks = response.content || response;
        this.totalElements = response.totalElements || response.length;
        console.log('Loaded feedbacks:', this.feedbacks);
      },
      error: (error: any) => {
        console.error('Error loading feedbacks:', error);
        this.snackBar.open('Failed to load feedbacks', 'Close', { duration: 3000 });
      }
    });
  }

  onPageChange(event: PageEvent) {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadFeedbacks();
  }
} 