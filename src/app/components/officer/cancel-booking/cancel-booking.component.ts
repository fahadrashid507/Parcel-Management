import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-officer-cancel-booking',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="officer-cancel-booking-container">
      <h2>Officer Cancel Booking</h2>
      <p>Officer cancel booking functionality will be implemented here.</p>
    </div>
  `,
  styles: [`
    .officer-cancel-booking-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
  `]
})
export class CancelBookingComponent {}