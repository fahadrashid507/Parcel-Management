import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-officer-feedback',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="officer-feedback-container">
      <h2>Officer Feedback</h2>
      <p>Officer feedback functionality will be implemented here.</p>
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
export class FeedbackComponent {} 