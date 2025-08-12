import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatTabsModule,
    MatIconModule,
    RouterModule
  ],
  template: `
    <div class="login-container">
      <mat-card class="login-card">
        <mat-card-header>
          <mat-card-title>Courier Service Login</mat-card-title>
          <mat-card-subtitle>Please login to continue</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <mat-tab-group>
            <mat-tab label="Customer Login">
              <form [formGroup]="customerLoginForm" (ngSubmit)="customerLogin()" class="login-form">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Customer ID</mat-label>
                  <input matInput formControlName="customerId" type="text" placeholder="Enter your Customer ID">
                  <mat-error *ngIf="customerLoginForm.get('customerId')?.hasError('required')">
                    Customer ID is required
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Password</mat-label>
                  <input matInput [type]="showCustomerPassword ? 'text' : 'password'" 
                         formControlName="password" placeholder="Enter your password">
                  <button mat-icon-button matSuffix (click)="toggleCustomerPasswordVisibility()" 
                          [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showCustomerPassword">
                    <mat-icon>{{ showCustomerPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                  <mat-error *ngIf="customerLoginForm.get('password')?.hasError('required')">
                    Password is required
                  </mat-error>
                </mat-form-field>

                <div class="form-actions">
                  <button mat-raised-button color="primary" 
                          type="submit" 
                          [disabled]="customerLoginForm.invalid || isLoading">
                    <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                    <span *ngIf="!isLoading">Customer Login</span>
                  </button>
                </div>
              </form>
            </mat-tab>

            <mat-tab label="Officer Login">
              <form [formGroup]="officerLoginForm" (ngSubmit)="officerLogin()" class="login-form">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Officer ID</mat-label>
                  <input matInput formControlName="customerId" type="text" placeholder="Enter your Officer ID">
                  <mat-error *ngIf="officerLoginForm.get('customerId')?.hasError('required')">
                    Officer ID is required
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Password</mat-label>
                  <input matInput [type]="showOfficerPassword ? 'text' : 'password'" 
                         formControlName="password" placeholder="Enter your password">
                  <button mat-icon-button matSuffix (click)="toggleOfficerPasswordVisibility()" 
                          [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showOfficerPassword">
                    <mat-icon>{{ showOfficerPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                  <mat-error *ngIf="officerLoginForm.get('password')?.hasError('required')">
                    Password is required
                  </mat-error>
                </mat-form-field>

                <div class="form-actions">
                  <button mat-raised-button color="accent" 
                          type="submit" 
                          [disabled]="officerLoginForm.invalid || isLoading">
                    <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                    <span *ngIf="!isLoading">Officer Login</span>
                  </button>
                </div>
              </form>
            </mat-tab>
          </mat-tab-group>

          <div class="register-link">
            <p>Don't have an account? <a routerLink="/register">Register here</a></p>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  background: linear-gradient(135deg, var(--background-color) 0%, var(--primary-color) 100%);
  animation: fadeIn 0.5s ease-in-out both;
}

.login-card {
  max-width: 400px;
  width: 100%;
  padding: 24px;
  background: var(--surface-color);
  border-radius: var(--border-radius);
  box-shadow: var(--card-shadow);
  backdrop-filter: blur(8px);
  animation: slideUp 0.5s ease-in-out both;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.login-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(0,0,0,0.15);
}

.login-form {
  padding: 20px 0;
}

.full-width {
  width: 100%;
  margin-bottom: 20px;
}

.mat-mdc-form-field {
  background: rgba(255, 255, 255, 0.6);
  border-radius: 8px;
  padding: 4px 8px;
}

.form-actions {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.form-actions button {
  padding: 10px 24px;
  font-weight: 600;
  border-radius: 8px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.form-actions button.mat-primary {
  background: linear-gradient(135deg, var(--primary-color), #35b7a6);
  color: #fff;
  box-shadow: 0 6px 16px rgba(0,150,136,0.25);
}

.form-actions button.mat-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(0,150,136,0.3);
}

.register-link {
  text-align: center;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid rgba(0,0,0,0.08);
  font-size: 0.95em;
}

.register-link a {
  color: var(--accent-color);
  text-decoration: none;
  font-weight: bold;
  position: relative;
}

.register-link a::after {
  content: "";
  position: absolute;
  left: 0; bottom: -2px;
  width: 100%; height: 2px;
  background: var(--accent-color);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.25s ease;
}

.register-link a:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

/* Animations */
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.98); }
  to   { opacity: 1; transform: scale(1); }
}

@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to   { transform: translateY(0); opacity: 1; }
}

  `]
})
export class LoginComponent {
  customerLoginForm: FormGroup;
  officerLoginForm: FormGroup;
  isLoading = false;
  showCustomerPassword = false;
  showOfficerPassword = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.customerLoginForm = this.fb.group({
      customerId: ['', [Validators.required]],
      password: ['', Validators.required]
    });

    this.officerLoginForm = this.fb.group({
      customerId: ['', [Validators.required]],
      password: ['', Validators.required]
    });
  }

  toggleCustomerPasswordVisibility() {
    this.showCustomerPassword = !this.showCustomerPassword;
  }

  toggleOfficerPasswordVisibility() {
    this.showOfficerPassword = !this.showOfficerPassword;
  }

  customerLogin() {
    if (this.customerLoginForm.valid) {
      this.isLoading = true;
      const loginData = this.customerLoginForm.value;

      console.log('Login attempt for:', loginData.customerId);

      this.authService.login(loginData).subscribe({
        next: (response) => {
          this.isLoading = false;
          console.log('Login response:', response);

          if (response.success) {
            // Store token and user info for customer
            localStorage.setItem('customer_token', response.token ?? '');
            localStorage.setItem('customer_user', JSON.stringify({
              id: response.id,
              customerName: response.customerName,
              email: response.email,
              countryCode: response.countryCode,
              mobileNumber: response.mobileNumber,
              address: response.address,
              role: response.role,
              uniqueId: response.uniqueId
            }));

            this.snackBar.open('Login successful!', 'Close', { duration: 3000 });

            // Redirect to customer dashboard
            this.router.navigate(['/customer/dashboard']);
          } else {
            this.snackBar.open(response.message || 'Login failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Login error:', error);
          
          let errorMessage = 'Login failed. Please try again.';
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 3000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }

  officerLogin() {
    if (this.officerLoginForm.valid) {
      this.isLoading = true;
      const loginData = this.officerLoginForm.value;

      console.log('Officer login attempt for:', loginData.customerId);

      this.authService.officerLogin(loginData).subscribe({
        next: (response) => {
          this.isLoading = false;
          console.log('Officer login response:', response);

          if (response.success) {
            // Store token and user info for officer
            localStorage.setItem('officer_token', response.token ?? '');
            localStorage.setItem('officer_user', JSON.stringify({
              id: response.id,
              customerName: response.customerName,
              email: response.email,
              countryCode: response.countryCode,
              mobileNumber: response.mobileNumber,
              address: response.address,
              role: response.role,
              uniqueId: response.uniqueId
            }));

            this.snackBar.open('Login successful!', 'Close', { duration: 3000 });
            this.router.navigate(['/officer/dashboard']);
          } else {
            this.snackBar.open(response.message || 'Login failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Officer login error:', error);
          
          let errorMessage = 'Login failed. Please try again.';
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 3000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }
} 