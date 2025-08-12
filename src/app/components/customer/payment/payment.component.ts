import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatIconModule } from '@angular/material/icon';
import { PaymentService } from '../../../services/payment.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatRadioModule,
    MatIconModule
  ],
  template: `
    <div class="payment-container">
      <mat-card class="payment-card">
        <mat-card-header>
          <mat-card-title>Payment Details</mat-card-title>
          <mat-card-subtitle>Complete your booking payment</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="booking-info" *ngIf="bookingInfo">
            <h3>Booking Information</h3>
            <div class="info-grid">
              <div class="info-item">
                <strong>Booking ID:</strong> {{ bookingInfo.bookingId }}
              </div>
              <div class="info-item">
                <strong>Amount:</strong> ₹{{ bookingInfo.amount | number:'1.2-2' }}
              </div>
            </div>
          </div>

          <form [formGroup]="paymentForm" (ngSubmit)="processPayment()" class="payment-form">
            <div class="form-section">
              <h3>Payment Method</h3>
              <div class="payment-type-selection">
                <mat-radio-group formControlName="paymentType" (change)="onPaymentTypeChange()">
                  <mat-radio-button value="CREDIT_CARD" class="payment-option">
                    <div class="payment-option-content">
                      <span class="payment-icon">💳</span>
                      <span>Credit Card</span>
                    </div>
                  </mat-radio-button>
                  <mat-radio-button value="DEBIT_CARD" class="payment-option">
                    <div class="payment-option-content">
                      <span class="payment-icon">🏦</span>
                      <span>Debit Card</span>
                    </div>
                  </mat-radio-button>
                </mat-radio-group>
              </div>
            </div>

            <div class="form-section">
              <h3>Card Details</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Card Number</mat-label>
                  <input matInput formControlName="cardNumber" 
                         placeholder="Enter 16-digit card number"
                         maxlength="16">
                  <mat-error *ngIf="paymentForm.get('cardNumber')?.hasError('required')">
                    Card number is required
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('cardNumber')?.hasError('pattern')">
                    Card number must be 16 digits
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('cardNumber')?.hasError('invalidCard')">
                    Invalid card number
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Cardholder Name</mat-label>
                  <input matInput formControlName="cardholderName" 
                         placeholder="Enter cardholder name">
                  <mat-error *ngIf="paymentForm.get('cardholderName')?.hasError('required')">
                    Cardholder name is required
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('cardholderName')?.hasError('pattern')">
                    Invalid cardholder name
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="quarter-width">
                  <mat-label>Expiry Date</mat-label>
                  <input matInput formControlName="expiryDate" 
                         placeholder="MM/YY"
                         maxlength="5">
                  <mat-error *ngIf="paymentForm.get('expiryDate')?.hasError('required')">
                    Expiry date is required
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('expiryDate')?.hasError('pattern')">
                    Use MM/YY format
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('expiryDate')?.hasError('invalidExpiry')">
                    Invalid expiry date
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="quarter-width">
                  <mat-label>CVV</mat-label>
                  <input matInput formControlName="cvv" 
                         placeholder="CVV"
                         maxlength="4"
                         [type]="showCVV ? 'text' : 'password'">
                  <button mat-icon-button matSuffix (click)="toggleCVVVisibility()" 
                          [attr.aria-label]="'Hide CVV'" [attr.aria-pressed]="showCVV">
                    <mat-icon>{{ showCVV ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                  <mat-error *ngIf="paymentForm.get('cvv')?.hasError('required')">
                    CVV is required
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('cvv')?.hasError('pattern')">
                    CVV must be 3-4 digits
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <!-- Demo Card Details -->
            <div class="demo-section" *ngIf="showDemoDetails">
              <h3>Demo Card Details</h3>
              <div class="demo-cards">
                <div class="demo-card" (click)="fillDemoCard('credit')">
                  <h4>Credit Card (Success)</h4>
                  <p><strong>Card:</strong> 4532015112830366</p>
                  <p><strong>Name:</strong> John Doe</p>
                  <p><strong>Expiry:</strong> 12/25</p>
                  <p><strong>CVV:</strong> 123</p>
                </div>
                <div class="demo-card" (click)="fillDemoCard('debit')">
                  <h4>Debit Card (Success)</h4>
                  <p><strong>Card:</strong> 4532015112830367</p>
                  <p><strong>Name:</strong> Jane Smith</p>
                  <p><strong>Expiry:</strong> 12/25</p>
                  <p><strong>CVV:</strong> 456</p>
                </div>
                <div class="demo-card error" (click)="fillDemoCard('error')">
                  <h4>Error Card (Failure)</h4>
                  <p><strong>Card:</strong> 4000000000000002</p>
                  <p><strong>Name:</strong> Error User</p>
                  <p><strong>Expiry:</strong> 12/25</p>
                  <p><strong>CVV:</strong> 789</p>
                </div>
              </div>
            </div>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="paymentForm.invalid || isLoading">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Pay ₹{{ bookingInfo?.amount | number:'1.2-2' }}</span>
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
    background:
      radial-gradient(800px 300px at 90% 10%, rgba(0,150,136,.08), transparent 60%),
      linear-gradient(135deg, #f4f7fa 0%, #e0f2f1 100%);
    min-height: 100vh;
    padding: 32px 0;
    animation: fadeIn .4s ease-in-out;
  }

  /* Payment container styling */
  .payment-container {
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
  .payment-container:hover {
    transform: translateY(-4px);
    box-shadow: 0 18px 44px rgba(0,0,0,.14);
  }

  /* Heading with underline accent */
  h2 {
    color: var(--primary-color);
    font-weight: 800;
    margin-bottom: 24px;
    letter-spacing: .3px;
    position: relative;
    padding-bottom: 10px;
  }
  h2::after {
    content: "";
    position: absolute;
    left: 0; bottom: 0;
    width: 120px; height: 4px;
    border-radius: 4px;
    background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
    box-shadow: 0 6px 14px rgba(0,150,136,.25);
  }

  .mat-form-field,
  .mat-mdc-form-field {
    margin-bottom: 24px;
    width: 100%;
  }

  /* Buttons row */
  .payment-actions {
    display: flex;
    justify-content: flex-end;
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

  .mat-raised-button.mat-primary,
  .mat-mdc-raised-button.mat-primary {
    background: linear-gradient(135deg, var(--primary-color), #35b7a6);
    color: #fff;
    box-shadow: 0 10px 22px rgba(0,150,136,.24);
  }
  .mat-raised-button.mat-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 28px rgba(0,150,136,.3);
    filter: brightness(1.03);
  }

  .mat-raised-button.mat-accent,
  .mat-mdc-raised-button.mat-accent {
    background: linear-gradient(135deg, var(--accent-color), #ffb57a);
    color: #fff;
    box-shadow: 0 10px 22px rgba(255,152,0,.22);
  }
  .mat-raised-button.mat-accent:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 28px rgba(255,152,0,.28);
    filter: brightness(1.03);
  }

  /* Demo Section */
  .demo-section {
    margin: 32px 0;
    padding: 24px;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-radius: 16px;
    border: 1px solid #e0e0e0;
    animation: fadeIn .6s ease-in-out;
  }
  .demo-section h3 {
    color: var(--primary-color);
    font-weight: 700;
    margin-bottom: 20px;
    text-align: center;
    font-size: 1.3em;
  }
  .demo-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
    margin-top: 20px;
  }
  .demo-card {
    border-radius: 12px;
    padding: 20px;
    border: 2px solid #e0e0e0;
    cursor: pointer;
    transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;
    position: relative;
    overflow: hidden;
  }
  .demo-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
  }

  /* Card variations */
  .demo-card:nth-child(1) {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
  }
  .demo-card:nth-child(2) {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    color: white;
  }
  .demo-card:nth-child(3) {
    background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
    color: #8b4513;
  }

  /* Card headings */
  .demo-card h4 {
    font-weight: 600;
    margin-bottom: 16px;
    font-size: 1.1em;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .demo-card h4::before {
    font-size: 1.2em;
  }
  .demo-card:nth-child(1) h4::before { content: '💳'; }
  .demo-card:nth-child(2) h4::before { content: '🏦'; }
  .demo-card:nth-child(3) h4::before { content: '⚠️'; }

  /* Card text */
  .demo-card p {
    margin: 8px 0;
    font-size: 0.9em;
    line-height: 1.4;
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
  @media (max-width: 768px) {
    .demo-cards {
      grid-template-columns: 1fr;
      gap: 16px;
    }
    .payment-container { padding: 24px 8px; }
    .demo-section { padding: 16px; }
    .demo-card { padding: 16px; }
  }
`]

})
export class PaymentComponent implements OnInit {
  paymentForm: FormGroup;
  isLoading = false;
  bookingInfo: any = null;
  showDemoDetails = true;
  showCVV = false; // New property to control CVV visibility

  // Demo card details
  private demoCards = {
    credit: {
      cardNumber: '4532015112830366',
      cardholderName: 'Ajay Kumar',
      expiryDate: '12/25',
      cvv: '123'
    },
    debit: {
      cardNumber: '4532015112830367',
      cardholderName: 'Arun',
      expiryDate: '12/25',
      cvv: '456'
    },
    error: {
      cardNumber: '4000000000000002',
      cardholderName: 'Error User',
      expiryDate: '12/25',
      cvv: '789'
    }
  };

  constructor(
    private fb: FormBuilder,
    private paymentService: PaymentService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.paymentForm = this.fb.group({
      paymentType: ['CREDIT_CARD', Validators.required],
      cardNumber: ['', [Validators.required, Validators.pattern('^[0-9]{16}$'), this.cardNumberValidator()]],
      cardholderName: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
      expiryDate: ['', [Validators.required, Validators.pattern('^(0[1-9]|1[0-2])/([0-9]{2})$'), this.expiryDateValidator()]],
      cvv: ['', [Validators.required, Validators.pattern('^[0-9]{3,4}$')]]
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const bookingId = params['bookingId'];
      const amount = params['amount'];
      
      if (bookingId) {
        this.bookingInfo = {
          bookingId: bookingId,
          amount: amount ? parseFloat(amount) : 250 // Use passed amount or default to 250
        };
        console.log('Booking info:', this.bookingInfo);
      }
    });
  }

  onPaymentTypeChange() {
    // Reset form when payment type changes
    this.paymentForm.patchValue({
      cardNumber: '',
      cardholderName: '',
      expiryDate: '',
      cvv: ''
    });
  }

  fillDemoCard(type: 'credit' | 'debit' | 'error') {
    const demoCard = this.demoCards[type];
    this.paymentForm.patchValue({
      cardNumber: demoCard.cardNumber,
      cardholderName: demoCard.cardholderName,
      expiryDate: demoCard.expiryDate,
      cvv: demoCard.cvv
    });
  }

  toggleCVVVisibility() {
    this.showCVV = !this.showCVV;
  }

  // Custom validator for card number
  cardNumberValidator() {
    return (control: any) => {
      if (!control.value) return null;
      
      const cardNumber = control.value.replace(/\s/g, '');
      
      // Check if it's an error demo card
      if (cardNumber === '4000000000000002') {
        return { invalidCard: true }; // Error demo card
      }
      
      // Luhn algorithm for real card validation
      let sum = 0;
      let isEven = false;
      
      for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber.charAt(i));
        
        if (isEven) {
          digit *= 2;
          if (digit > 9) {
            digit -= 9;
          }
        }
        
        sum += digit;
        isEven = !isEven;
      }
      
      return sum % 10 === 0 ? null : { invalidCard: true };
    };
  }

  // Custom validator for expiry date
  expiryDateValidator() {
    return (control: any) => {
      if (!control.value) return null;
      
      const [month, year] = control.value.split('/');
      const currentDate = new Date();
      const currentYear = currentDate.getFullYear() % 100;
      const currentMonth = currentDate.getMonth() + 1;
      
      const expMonth = parseInt(month);
      const expYear = parseInt(year);
      
      if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
        return { invalidExpiry: true };
      }
      
      return null;
    };
  }

  processPayment() {
    if (this.paymentForm.valid) {
      this.isLoading = true;
      const paymentRequest = {
        bookingId: this.bookingInfo.bookingId,
        ...this.paymentForm.value
      };

      console.log('Payment request:', paymentRequest); // Debug log
      console.log('Customer token:', localStorage.getItem('customer_token')); // Debug log
      console.log('Officer token:', localStorage.getItem('officer_token')); // Debug log

      // Check if it's an error demo card
      if (paymentRequest.cardNumber === '4000000000000002') {
        setTimeout(() => {
          this.isLoading = false;
          this.snackBar.open('Payment failed: Insufficient funds', 'Close', { duration: 3000 });
        }, 2000);
        return;
      }

      // Always use the real backend API for all payments

      this.paymentService.processPayment(paymentRequest).subscribe({
        next: (response) => {
          this.isLoading = false;
          console.log('Payment response:', response); // Debug log
          if (response.success) {
            this.snackBar.open('Payment successful!', 'Close', { duration: 3000 });
            
            // Add a small delay to ensure payment is saved before navigating
            setTimeout(() => {
              this.router.navigate(['/customer/payment-success'], {
                queryParams: { 
                  paymentId: response.payment?.paymentId,
                  transactionId: response.payment?.transactionId,
                  amount: this.bookingInfo.amount,
                  bookingId: this.bookingInfo.bookingId
                }
              });
            }, 1000); // 1 second delay
          } else {
            this.snackBar.open(response.message || 'Payment failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Payment error:', error); // Debug log
          this.snackBar.open('Payment failed. Please try again.', 'Close', { duration: 3000 });
        }
      });
    }
  }
} 