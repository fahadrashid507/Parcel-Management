import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { FeedbackService } from '../../../services/feedback.service';
import { FeedbackResponse } from '../../../models/feedback.model';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSelectModule
  ],
  template: `
    <div class="feedback-container">
      <mat-card class="feedback-card">
        <mat-card-header>
          <mat-card-title>Add Feedback</mat-card-title>
          <mat-card-subtitle>Share your experience with our service</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="feedbackForm" (ngSubmit)="submitFeedback()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Booking ID</mat-label>
              <input matInput formControlName="bookingId" 
                     placeholder="Enter booking ID">
              <mat-error *ngIf="feedbackForm.get('bookingId')?.hasError('required')">
                Booking ID is required
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Feedback Description</mat-label>
              <textarea matInput formControlName="description" 
                        rows="4" 
                        placeholder="Share your experience with our service (minimum 10 characters)..."></textarea>
              <mat-error *ngIf="feedbackForm.get('description')?.hasError('required')">
                Feedback description is required
              </mat-error>
              <mat-error *ngIf="feedbackForm.get('description')?.hasError('minlength')">
                Feedback description must be at least 10 characters
              </mat-error>
              <mat-error *ngIf="feedbackForm.get('description')?.hasError('maxlength')">
                Feedback description cannot exceed 500 characters
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Rating</mat-label>
              <mat-select formControlName="rating">
                <mat-option value="1">1 Star</mat-option>
                <mat-option value="2">2 Stars</mat-option>
                <mat-option value="3">3 Stars</mat-option>
                <mat-option value="4">4 Stars</mat-option>
                <mat-option value="5">5 Stars</mat-option>
              </mat-select>
              <mat-error *ngIf="feedbackForm.get('rating')?.hasError('required')">
                Rating is required
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="feedbackForm.invalid || isLoading">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Submit Feedback</span>
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      background: linear-gradient(135deg, #f4f7fa 0%, #e0f2f1 100%);
      min-height: 100vh;
      padding: 32px 0;
    }
    .feedback-container {
      max-width: 700px;
      margin: 0 auto;
      background: var(--surface-color);
      border-radius: var(--border-radius);
      box-shadow: var(--card-shadow);
      padding: 40px 32px;
    }
    h2 {
      color: var(--primary-color);
      font-weight: 700;
      margin-bottom: 24px;
    }
    .mat-form-field {
      margin-bottom: 24px;
    }
    .feedback-actions {
      display: flex;
      justify-content: flex-end;
      gap: 16px;
      margin-top: 32px;
    }
    .mat-raised-button {
      border-radius: 8px;
      font-weight: 600;
      font-size: 1.1em;
    }
    .mat-raised-button.mat-primary {
      background: var(--primary-color);
      color: #fff;
    }
    .mat-raised-button.mat-accent {
      background: var(--accent-color);
      color: #fff;
    }
    @media (max-width: 700px) {
      .feedback-container { padding: 24px 8px; }
    }
  `]
})
export class FeedbackComponent {
  feedbackForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private feedbackService: FeedbackService,
    private snackBar: MatSnackBar
  ) {
    this.feedbackForm = this.fb.group({
      bookingId: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      rating: ['', Validators.required]
    });
  }

  submitFeedback() {
    if (this.feedbackForm.valid) {
      this.isLoading = true;
      const feedbackData = this.feedbackForm.value;

      console.log('Submitting feedback:', feedbackData);

      this.feedbackService.addFeedback(feedbackData).subscribe({
        next: (response: FeedbackResponse) => {
          this.isLoading = false;
          if (response.success) {
            this.snackBar.open(response.message || 'Feedback submitted successfully', 'Close', { duration: 3000 });
            this.feedbackForm.reset();
          } else {
            this.snackBar.open(response.message || 'Feedback submission failed', 'Close', { duration: 3000 });
          }
          console.log('Feedback response:', response);
        },
        error: (error: any) => {
          this.isLoading = false;
          console.error('Error submitting feedback:', error);
          
          let errorMessage = 'Failed to submit feedback. Please try again.';
          
          // Handle validation errors from backend
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          } else if (error.status === 400) {
            errorMessage = 'Please check your input and try again.';
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }
}